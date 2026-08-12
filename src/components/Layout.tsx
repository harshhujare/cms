import { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  Star,
  BookOpen,
  MapPin,
  Settings,
  Image,
  LogOut,
  Sun,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  AlertCircle,
  Upload,
} from "lucide-react";
import { useAuthStore } from "../store/auth.store";
import toast from "react-hot-toast";

// ── Navigation Config ─────────────────────────────────────────────

const NAV_GROUPS = [
  {
    label: "Content",
    items: [
      { to: "/", icon: LayoutDashboard, label: "Dashboard", exact: true },
      { to: "/services", icon: Stethoscope, label: "Services" },
      { to: "/testimonials", icon: Star, label: "Testimonials" },
      { to: "/health-guide", icon: BookOpen, label: "Health Guide" },
      { to: "/locations", icon: MapPin, label: "Location Pages" },
    ],
  },
  {
    label: "System",
    items: [
      { to: "/settings", icon: Settings, label: "Site Settings" },
      { to: "/media", icon: Image, label: "Media Library" },
    ],
  },
];

// Route label map for breadcrumbs
const ROUTE_LABELS: Record<string, string> = {
  "/": "Dashboard",
  "/services": "Services",
  "/testimonials": "Testimonials",
  "/health-guide": "Health Guide",
  "/locations": "Location Pages",
  "/settings": "Site Settings",
  "/media": "Media Library",
};

// ── Live Clock ────────────────────────────────────────────────────

function LiveClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="text-xs font-mono text-slate-500 tabular-nums">
      {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
    </span>
  );
}

// ── Layout ────────────────────────────────────────────────────────

export function Layout() {
  const { admin, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  // Resolve page title from location
  const segments = location.pathname.split("/").filter(Boolean);
  const base = segments.length > 0 ? `/${segments[0]}` : "/";
  const pageTitle = ROUTE_LABELS[base] ?? "Page";
  const isSubPage = segments.length > 1;

  const sidebarWidth = collapsed ? "w-16" : "w-60";

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--color-bg)" }}>

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside
        className={`flex-shrink-0 flex flex-col ${sidebarWidth} transition-all duration-300 ease-in-out relative z-20`}
        style={{
          background: "#0B1529",
          backdropFilter: "blur(var(--glass-blur))",
          WebkitBackdropFilter: "blur(var(--glass-blur))",
          borderRight: "1px solid rgba(8,145,178,0.15)",
          boxShadow: "4px 0 32px rgba(0,0,0,0.4)",
        }}
      >
        {/* Logo */}
        <div
          className={`flex items-center gap-3 px-4 py-4 flex-shrink-0 ${collapsed ? "justify-center" : ""}`}
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: "linear-gradient(135deg, #0891B2, #059669)",
              animation: "pulse-glow 2s ease-in-out infinite",
            }}
          >
            <Sun size={16} color="white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-bold text-sm text-white truncate" style={{ fontFamily: "var(--font-heading)" }}>
                Sunshine CMS
              </p>
              <p className="text-xs" style={{ color: "var(--color-primary-light)" }}>Admin Panel</p>
            </div>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute -right-3 top-[52px] w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors z-30"
          style={{
            background: "var(--color-surface-2)",
            border: "1px solid var(--glass-border)",
            color: "var(--color-primary)",
          }}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed
            ? <PanelLeftOpen size={12} />
            : <PanelLeftClose size={12} />
          }
        </button>

        {/* Nav Groups */}
        <nav className="flex-1 overflow-y-auto py-4 px-2" aria-label="CMS navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-4">
              {!collapsed && (
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest px-3 mb-2"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {group.label}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.items.map(({ to, icon: Icon, label, exact }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={exact}
                      title={collapsed ? label : undefined}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl text-sm font-medium transition-all cursor-pointer group relative
                        ${collapsed ? "justify-center p-2" : "px-3 py-2.5"}
                        ${isActive
                          ? "text-cyan-300"
                          : "text-slate-400 hover:text-slate-100"
                        }`
                      }
                      style={({ isActive }) => isActive ? {
                        background: "rgba(8,145,178,0.12)",
                        borderLeft: collapsed ? "none" : "2px solid #0891B2",
                        paddingLeft: collapsed ? "" : "calc(0.75rem - 2px)",
                        boxShadow: "inset 0 0 12px rgba(8,145,178,0.06)",
                      } : {
                        borderLeft: collapsed ? "none" : "2px solid transparent",
                      }}
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={16}
                            style={{
                              flexShrink: 0,
                              color: isActive ? "#67E8F9" : undefined,
                              transition: "color 150ms ease",
                            }}
                            className={isActive ? "" : "text-slate-500 group-hover:text-slate-300"}
                            aria-hidden="true"
                          />
                          {!collapsed && label}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Admin Footer */}
        <div className="flex-shrink-0 px-2 pb-3" style={{ borderTop: "1px solid var(--color-border)" }}>
          {!collapsed && (
            <div className={`flex items-center gap-3 px-3 py-3`}>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, #0891B2, #059669)" }}
              >
                {admin?.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-100 truncate">{admin?.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{admin?.email}</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="flex justify-center py-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, #0891B2, #059669)" }}
                title={admin?.name}
              >
                {admin?.name.charAt(0).toUpperCase()}
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={`flex items-center gap-2 w-full rounded-xl text-sm transition-all cursor-pointer group
              ${collapsed ? "justify-center p-2" : "px-3 py-2"}`}
            style={{ color: "var(--color-text-muted)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(239,68,68,0.1)";
              e.currentTarget.style.color = "#F87171";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--color-text-muted)";
            }}
            title={collapsed ? "Logout" : undefined}
          >
            <LogOut size={16} style={{ flexShrink: 0 }} aria-hidden="true" />
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>

      {/* ── Main Area ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Top Header */}
        <header
          className="flex-shrink-0 flex items-center justify-between px-6 py-3 z-10"
          style={{
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            background: "#08132A",
          }}
        >
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500 text-xs">Sunshine CMS</span>
            <ChevronRight size={12} style={{ color: "#334155" }} />
            {isSubPage ? (
              <>
                <span className="text-slate-500 text-xs cursor-pointer hover:text-slate-300 transition-colors" onClick={() => navigate(base)}>
                  {ROUTE_LABELS[base]}
                </span>
                <ChevronRight size={12} style={{ color: "#334155" }} />
                <span className="text-xs font-medium text-slate-300">Edit</span>
              </>
            ) : (
              <span className="text-xs font-medium text-slate-300" style={{ fontFamily: "var(--font-heading)" }}>
                {pageTitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <LiveClock />
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg, #0891B2, #059669)" }}
              title={admin?.name}
            >
              {admin?.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// ── Reusable UI Components ────────────────────────────────────────

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between mb-8 gap-4">
      <div>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h1>
        {description && (
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>{description}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={{
        background: "#0D1B38",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.5)",
      }}
    >
      {children}
    </div>
  );
}

export function Btn({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}) {
  const base = "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: "linear-gradient(135deg, #0891B2, #059669)",
      color: "#fff",
      boxShadow: "0 2px 12px rgba(8,145,178,0.3)",
    },
    secondary: {
      background: "rgba(255,255,255,0.07)",
      border: "1px solid rgba(255,255,255,0.1)",
      color: "var(--color-text)",
    },
    danger: {
      background: "rgba(239,68,68,0.1)",
      border: "1px solid rgba(239,68,68,0.2)",
      color: "#F87171",
    },
    ghost: {
      background: "transparent",
      color: "var(--color-text-muted)",
    },
  };

  const hoverVariants: Record<string, React.CSSProperties> = {
    primary: { background: "linear-gradient(135deg, #0E7490, #047857)", boxShadow: "0 4px 20px rgba(8,145,178,0.4)" },
    secondary: { background: "rgba(255,255,255,0.1)" },
    danger: { background: "rgba(239,68,68,0.18)", color: "#FCA5A5" },
    ghost: { background: "rgba(255,255,255,0.07)", color: "var(--color-text)" },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${className}`}
      style={variants[variant]}
      onMouseEnter={(e) => !disabled && Object.assign(e.currentTarget.style, hoverVariants[variant])}
      onMouseLeave={(e) => !disabled && Object.assign(e.currentTarget.style, variants[variant])}
    >
      {children}
    </button>
  );
}

export function Input({
  label,
  error,
  hint,
  maxLength,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
  maxLength?: number;
}) {
  const value = (props.value as string) || "";
  return (
    <div className={className}>
      {label && (
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-sm font-medium text-slate-300">{label}</label>
          {maxLength && (
            <span className={`text-xs ${value.length > maxLength * 0.9 ? "text-yellow-400" : "text-slate-600"}`}>
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
      <input
        {...props}
        maxLength={maxLength}
        className="w-full px-3 py-2.5 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: `1px solid ${error ? "#EF4444" : "rgba(255,255,255,0.12)"}`,
          ...(error ? {} : {}),
        }}
        onFocus={(e) => {
          e.target.style.borderColor = error ? "#EF4444" : "var(--color-primary)";
          e.target.style.boxShadow = error
            ? "0 0 0 3px rgba(239,68,68,0.15)"
            : "0 0 0 3px rgba(8,145,178,0.15)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? "#EF4444" : "rgba(255,255,255,0.12)";
          e.target.style.boxShadow = "none";
        }}
      />
      {hint && !error && <p className="text-xs text-slate-600 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

export function Textarea({
  label,
  error,
  hint,
  maxLength,
  className = "",
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  hint?: string;
  maxLength?: number;
}) {
  const value = (props.value as string) || "";
  return (
    <div className={className}>
      {label && (
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-sm font-medium text-slate-300">{label}</label>
          {maxLength && (
            <span className={`text-xs ${value.length > maxLength * 0.9 ? "text-yellow-400" : "text-slate-600"}`}>
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
      <textarea
        {...props}
        maxLength={maxLength}
        className="w-full px-3 py-2.5 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all resize-y min-h-[100px]"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: `1px solid ${error ? "#EF4444" : "rgba(255,255,255,0.12)"}`,
        }}
        onFocus={(e) => {
          e.target.style.borderColor = error ? "#EF4444" : "var(--color-primary)";
          e.target.style.boxShadow = error
            ? "0 0 0 3px rgba(239,68,68,0.15)"
            : "0 0 0 3px rgba(8,145,178,0.15)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? "#EF4444" : "rgba(255,255,255,0.12)";
          e.target.style.boxShadow = "none";
        }}
      />
      {hint && !error && <p className="text-xs text-slate-600 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <div
        onClick={() => onChange(!checked)}
        className="relative w-10 h-5 rounded-full transition-all duration-200"
        style={{
          background: checked ? "var(--color-primary)" : "rgba(255,255,255,0.1)",
          boxShadow: checked ? "0 0 10px rgba(8,145,178,0.4)" : "none",
        }}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`}
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
        />
      </div>
      {label && <span className="text-sm text-slate-300">{label}</span>}
    </label>
  );
}

export function ArrayField({
  label,
  values,
  onChange,
  placeholder = "Add item...",
}: {
  label: string;
  values: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}) {
  const add = () => onChange([...values, ""]);
  const remove = (i: number) => onChange(values.filter((_, idx) => idx !== i));
  const update = (i: number, val: string) => {
    const next = [...values];
    next[i] = val;
    onChange(next);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        <button
          type="button"
          onClick={add}
          className="text-xs cursor-pointer transition-colors"
          style={{ color: "var(--color-primary-light)" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "#67E8F9"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-primary-light)"}
        >
          + Add
        </button>
      </div>
      <div className="space-y-2">
        {values.map((v, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={v}
              onChange={(e) => update(i, e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3 py-2 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
              onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(8,145,178,0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.boxShadow = "none"; }}
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="px-2.5 rounded-xl text-slate-600 hover:text-red-400 cursor-pointer transition-colors hover:bg-red-500/10"
            >
              ×
            </button>
          </div>
        ))}
        {values.length === 0 && (
          <p className="text-xs text-slate-700 italic">No items yet. Click + Add.</p>
        )}
      </div>
    </div>
  );
}

export function FAQField({
  values,
  onChange,
}: {
  values: { question: string; answer: string }[];
  onChange: (v: { question: string; answer: string }[]) => void;
}) {
  const add = () => onChange([...values, { question: "", answer: "" }]);
  const remove = (i: number) => onChange(values.filter((_, idx) => idx !== i));
  const update = (i: number, field: "question" | "answer", val: string) => {
    const next = [...values];
    next[i] = { ...next[i], [field]: val };
    onChange(next);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-medium text-slate-300">FAQ Pairs</label>
        <button
          type="button"
          onClick={add}
          className="text-xs cursor-pointer transition-colors"
          style={{ color: "var(--color-primary-light)" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "#67E8F9"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-primary-light)"}
        >
          + Add FAQ
        </button>
      </div>
      <div className="space-y-4">
        {values.map((faq, i) => (
          <div
            key={i}
            className="rounded-2xl p-4 relative"
            style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
          >
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute top-3 right-3 text-slate-600 hover:text-red-400 cursor-pointer text-lg leading-none transition-colors"
            >
              ×
            </button>
            <p className="text-[10px] text-slate-600 mb-2 font-mono">FAQ #{i + 1}</p>
            <input
              value={faq.question}
              onChange={(e) => update(i, "question", e.target.value)}
              placeholder="Question"
              className="w-full px-3 py-2 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all mb-2"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
              onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(8,145,178,0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.boxShadow = "none"; }}
            />
            <textarea
              value={faq.answer}
              onChange={(e) => update(i, "answer", e.target.value)}
              placeholder="Answer"
              rows={3}
              className="w-full px-3 py-2 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all resize-y"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
              onFocus={(e) => { e.target.style.borderColor = "var(--color-primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(8,145,178,0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        ))}
        {values.length === 0 && (
          <p className="text-xs text-slate-700 italic">No FAQs yet. Click + Add FAQ.</p>
        )}
      </div>
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  const navigate = useNavigate();
  return (
    <nav className="flex items-center gap-1.5 text-xs mb-6" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="w-3 h-3 text-slate-700" />}
          {item.to ? (
            <button
              onClick={() => navigate(item.to!)}
              className="transition-colors cursor-pointer"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-text)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-text-muted)"}
            >
              {item.label}
            </button>
          ) : (
            <span className="text-slate-300 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function StatusBadge({ published }: { published: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={published
        ? { background: "rgba(8,145,178,0.12)", color: "#22D3EE", border: "1px solid rgba(8,145,178,0.2)" }
        : { background: "rgba(255,255,255,0.07)", color: "var(--color-text-muted)", border: "1px solid rgba(255,255,255,0.12)" }
      }
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${published ? "animate-pulse" : ""}`}
        style={{ background: published ? "#22D3EE" : "#475569" }}
      />
      {published ? "Published" : "Draft"}
    </span>
  );
}

export function ImageUploadField({
  label,
  value,
  folder,
  onChange,
}: {
  label: string;
  value: string;
  folder: string;
  onChange: (url: string, key: string) => void;
}) {
  const { uploadApi } = require("../api/client");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await uploadApi.uploadImage(file, folder);
      onChange(res.data.data.url, res.data.data.key);
    } catch {
      toast.error("Upload failed");
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      <div className="flex gap-3 items-start">
        {value ? (
          <img src={value} alt={label} className="w-20 h-20 object-cover rounded-xl" style={{ border: "1px solid var(--color-border)" }} />
        ) : (
          <div
            className="w-20 h-20 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px dashed rgba(255,255,255,0.1)" }}
          >
            <Upload className="w-6 h-6" style={{ color: "var(--color-text-dim)" }} />
          </div>
        )}
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            id={`upload-${label}`}
            className="hidden"
          />
          <label
            htmlFor={`upload-${label}`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm cursor-pointer transition-all"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "var(--color-text)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
          >
            <Upload className="w-3 h-3" />
            {value ? "Change" : "Upload"}
          </label>
          {value && (
            <p className="text-xs text-slate-600 mt-1 truncate max-w-[200px]">{value.split("/").pop()}</p>
          )}
        </div>
      </div>
    </div>
  );
}
