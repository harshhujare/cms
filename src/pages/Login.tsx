import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { Sun, Lock, Mail, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Email and password required");
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate("/");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Ambient Glow Orbs */}
      <div
        className="orb orb-cyan animate-float"
        style={{ top: "-100px", left: "-100px", animationDelay: "0s" }}
      />
      <div
        className="orb orb-teal animate-float"
        style={{ bottom: "-120px", right: "-80px", animationDelay: "3s" }}
      />
      <div
        className="orb orb-cyan"
        style={{
          width: "300px",
          height: "300px",
          bottom: "20%",
          left: "60%",
          opacity: 0.08,
          animationDelay: "1.5s",
        }}
      />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(8,145,178,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,145,178,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Login Card */}
      <div
        className="w-full max-w-md relative z-10 animate-fade-in rounded-3xl p-8"
        style={{
          background: "#0B1A35",
          border: "1px solid rgba(8,145,178,0.25)",
          boxShadow: "0 0 60px rgba(8,145,178,0.12), 0 24px 64px rgba(0,0,0,0.6)",
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              position: "relative",
              flexShrink: 0,
              background: "linear-gradient(135deg, #0891B2, #059669)",
              boxShadow: "0 0 32px rgba(8,145,178,0.4), 0 8px 24px rgba(0,0,0,0.3)",
            }}
          >
            <Sun size={28} color="white" />
            {/* Glow ring */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "16px",
                border: "2px solid rgba(8,145,178,0.4)",
                transform: "scale(1.15)",
                pointerEvents: "none",
              }}
            />
          </div>
          <h1
            className="text-2xl font-bold text-white mb-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Sunshine CMS
          </h1>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Sign in to manage your hospital website
          </p>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{ background: "linear-gradient(90deg, transparent, rgba(8,145,178,0.3), transparent)" }}
        />

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-slate-300 mb-1.5"
            >
              Email address
            </label>
            <div className="relative">
              <Mail
                size={16}
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)", flexShrink: 0 }}
              />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sunshine.com"
                autoComplete="email"
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#0891B2";
                  e.target.style.boxShadow = "0 0 0 3px rgba(8,145,178,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255,255,255,0.12)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-slate-300 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)", flexShrink: 0 }}
              />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className="w-full pl-10 pr-10 py-3 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#0891B2";
                  e.target.style.boxShadow = "0 0 0 3px rgba(8,145,178,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255,255,255,0.12)";
                  e.target.style.boxShadow = "none";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer transition-colors"
                style={{ color: "var(--color-text-muted)" }}
                onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-text)"}
                onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-text-muted)"}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            id="login-submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #0891B2, #059669)",
              boxShadow: loading ? "none" : "0 4px 20px rgba(8,145,178,0.4)",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.boxShadow = "0 6px 28px rgba(8,145,178,0.55)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(8,145,178,0.4)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid white",
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
                Signing in...
              </span>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        {/* Footer */}
        <p
          className="text-center text-xs mt-6"
          style={{ color: "var(--color-text-dim)" }}
        >
          Sunshine Hospital CMS · Admin Access Only
        </p>
      </div>
    </div>
  );
}
