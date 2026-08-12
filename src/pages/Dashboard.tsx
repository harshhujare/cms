import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Stethoscope, Star, BookOpen, MapPin, Settings, Image,
  ArrowRight, AlertCircle, CheckCircle2,
} from "lucide-react";
import { servicesApi, testimonialsApi, healthGuideApi, locationsApi } from "../api/client";
import { useAuthStore } from "../store/auth.store";

interface Stats {
  services: number;
  testimonials: number;
  articles: number;
  locations: number;
}

const STAT_CARDS = [
  {
    key: "services" as keyof Stats,
    label: "Services",
    icon: Stethoscope,
    to: "/services",
    accent: "#0891B2",
    accentBg: "rgba(8,145,178,0.1)",
    accentBorder: "rgba(8,145,178,0.25)",
    accentGlow: "rgba(8,145,178,0.15)",
  },
  {
    key: "testimonials" as keyof Stats,
    label: "Testimonials",
    icon: Star,
    to: "/testimonials",
    accent: "#EAB308",
    accentBg: "rgba(234,179,8,0.1)",
    accentBorder: "rgba(234,179,8,0.25)",
    accentGlow: "rgba(234,179,8,0.1)",
  },
  {
    key: "articles" as keyof Stats,
    label: "Health Articles",
    icon: BookOpen,
    to: "/health-guide",
    accent: "#8B5CF6",
    accentBg: "rgba(139,92,246,0.1)",
    accentBorder: "rgba(139,92,246,0.25)",
    accentGlow: "rgba(139,92,246,0.1)",
  },
  {
    key: "locations" as keyof Stats,
    label: "Location Pages",
    icon: MapPin,
    to: "/locations",
    accent: "#F43F5E",
    accentBg: "rgba(244,63,94,0.1)",
    accentBorder: "rgba(244,63,94,0.25)",
    accentGlow: "rgba(244,63,94,0.1)",
  },
];

const QUICK_ACTIONS = [
  {
    label: "Services",
    desc: "Medical treatments & procedures",
    icon: Stethoscope,
    to: "/services",
    accent: "#0891B2",
    accentBg: "rgba(8,145,178,0.12)",
  },
  {
    label: "Testimonials",
    desc: "Patient reviews & feedback",
    icon: Star,
    to: "/testimonials",
    accent: "#EAB308",
    accentBg: "rgba(234,179,8,0.12)",
  },
  {
    label: "Health Guide",
    desc: "Articles & health resources",
    icon: BookOpen,
    to: "/health-guide",
    accent: "#8B5CF6",
    accentBg: "rgba(139,92,246,0.12)",
  },
  {
    label: "Locations",
    desc: "Hospital location pages",
    icon: MapPin,
    to: "/locations",
    accent: "#F43F5E",
    accentBg: "rgba(244,63,94,0.12)",
  },
  {
    label: "Site Settings",
    desc: "Phone, maps, domain, SEO",
    icon: Settings,
    to: "/settings",
    accent: "#64748B",
    accentBg: "rgba(100,116,139,0.12)",
  },
  {
    label: "Media Library",
    desc: "Images & uploaded assets",
    icon: Image,
    to: "/media",
    accent: "#3B82F6",
    accentBg: "rgba(59,130,246,0.12)",
  },
];

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function getDateString(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Skeleton card for loading state
function StatSkeleton() {
  return (
    <div
      className="rounded-2xl p-6 overflow-hidden"
      style={{ background: "#0D1B38", border: "1px solid rgba(255,255,255,0.1)" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="skeleton w-10 h-10 rounded-xl" />
        <div className="skeleton w-12 h-8 rounded-lg" />
      </div>
      <div className="skeleton w-24 h-4 rounded mt-2" />
    </div>
  );
}

export function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { admin } = useAuthStore();

  useEffect(() => {
    Promise.all([
      servicesApi.getAll(),
      testimonialsApi.getAll(),
      healthGuideApi.getAll(),
      locationsApi.getAll(),
    ])
      .then(([s, t, h, l]) => {
        setStats({
          services: s.data.data.length,
          testimonials: t.data.data.length,
          articles: h.data.data.length,
          locations: l.data.data.length,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in max-w-6xl">

      {/* ── Greeting Banner ──────────────────────────────────── */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1
              className="text-3xl font-bold text-white mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {getGreeting()}, {admin?.name?.split(" ")[0] ?? "Admin"}
            </h1>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {getDateString()}
            </p>
          </div>
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(5,150,105,0.1)",
              border: "1px solid rgba(5,150,105,0.2)",
              color: "#34D399",
            }}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            All Systems Operational
          </div>
        </div>
      </div>

      {/* ── KPI Stat Cards ───────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <StatSkeleton key={i} />)
          : STAT_CARDS.map(({ key, label, icon: Icon, to, accent, accentBg, accentBorder, accentGlow }) => (
          <button
              key={key}
              onClick={() => navigate(to)}
              className="rounded-2xl p-5 text-left cursor-pointer transition-all duration-200 group overflow-hidden relative"
              style={{
                background: "#0D1B38",
                border: `1px solid ${accentBorder}`,
                boxShadow: "0 2px 16px rgba(0,0,0,0.5)",
                minHeight: "120px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.5), 0 0 24px ${accentGlow}`;
                e.currentTarget.style.borderColor = accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.5)";
                e.currentTarget.style.borderColor = accentBorder;
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
              />

              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
                >
                  <Icon size={20} style={{ color: accent }} aria-hidden="true" />
                </div>
                <span
                  className="text-4xl font-bold tabular-nums"
                  style={{ fontFamily: "var(--font-heading)", color: accent }}
                >
                  {stats?.[key] ?? 0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>{label}</p>
                <ArrowRight
                  className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0"
                  style={{ color: accent }}
                />
              </div>
            </button>
          ))
        }
      </div>

      {/* ── Quick Actions ────────────────────────────────────── */}
      <div className="mb-10">
        <h2
          className="text-[11px] font-semibold uppercase tracking-widest mb-4"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-heading)" }}
        >
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {QUICK_ACTIONS.map(({ label, desc, icon: Icon, to, accent, accentBg }) => (
            <button
              key={to}
              onClick={() => navigate(to)}
              className="flex items-center gap-3 p-4 rounded-2xl text-left cursor-pointer transition-all duration-200 group"
              style={{
                background: "#0D1B38",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = accentBg;
                e.currentTarget.style.borderColor = accent;
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#0D1B38";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{ background: accentBg, border: `1px solid rgba(255,255,255,0.07)` }}
              >
                <Icon size={16} style={{ color: accent }} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                  {label}
                </p>
                <p className="text-xs truncate mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                  {desc}
                </p>
              </div>
              <ArrowRight
                className="w-3.5 h-3.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0"
                style={{ color: accent }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ── System Alert ─────────────────────────────────────── */}
      <div
        className="rounded-2xl p-5 flex items-start gap-4"
        style={{
          background: "rgba(8,145,178,0.08)",
          border: "1px solid rgba(8,145,178,0.3)",
          borderLeft: "3px solid #0891B2",
        }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: "rgba(8,145,178,0.15)" }}
        >
          <AlertCircle size={16} style={{ color: "var(--color-primary)" }} />
        </div>
        <div className="flex-1">
          <h3
            className="text-sm font-semibold mb-1"
            style={{ color: "var(--color-primary-light)", fontFamily: "var(--font-heading)" }}
          >
            Before Going Live — Fill in Site Settings
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
            Update <span className="text-slate-300 font-medium">Site Settings</span> with the hospital phone number, Google Maps embed URL, domain name, and upload all required images (hero, OG image, doctor photos, facility photos).
          </p>
          <button
            onClick={() => navigate("/settings")}
            className="text-xs mt-2 cursor-pointer transition-colors underline underline-offset-2"
            style={{ color: "var(--color-primary-light)" }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#67E8F9"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-primary-light)"}
          >
            Go to Site Settings →
          </button>
        </div>
      </div>

    </div>
  );
}
