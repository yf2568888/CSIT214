import React, { useState, useEffect } from "react";

// --- Floating particle background ---
function Particles() {
  const items = Array.from({ length: 18 }, (_, i) => i);
  return (
    <div style={styles.particleContainer}>
      {items.map((i) => {
        const size = Math.random() * 6 + 3;
        const left = Math.random() * 100;
        const delay = Math.random() * 8;
        const duration = Math.random() * 10 + 12;
        const opacity = Math.random() * 0.25 + 0.08;
        return (
          <div
            key={i}
            style={{
              ...styles.particle,
              width: size,
              height: size,
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
}

// --- Simple Math CAPTCHA ---
function Captcha({ onVerify }) {
  const [num1] = useState(() => Math.floor(Math.random() * 9) + 1);
  const [num2] = useState(() => Math.floor(Math.random() * 9) + 1);
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("idle"); // idle | ok | fail

  const check = () => {
    if (parseInt(answer) === num1 + num2) {
      setStatus("ok");
      onVerify(true);
    } else {
      setStatus("fail");
      onVerify(false);
      setAnswer("");
    }
  };

  return (
    <div style={styles.captchaRow}>
      <span style={styles.captchaLabel}>
        {num1} + {num2} = ?
      </span>
      <input
        type="number"
        value={answer}
        onChange={(e) => {
          setAnswer(e.target.value);
          setStatus("idle");
          onVerify(false);
        }}
        placeholder="Answer"
        style={{
          ...styles.captchaInput,
          borderColor:
            status === "ok" ? "#22c55e" : status === "fail" ? "#ef4444" : "#d1d5db",
        }}
      />
      <button type="button" onClick={check} style={styles.captchaBtn}>
        Verify
      </button>
      {status === "ok" && <span style={styles.captchaOk}>✓</span>}
      {status === "fail" && <span style={styles.captchaFail}>✗ Try again</span>}
    </div>
  );
}

// --- Main component ---
export default function FlyDreamAirLogin({ onLoginSuccess }) {
  const [tab, setTab] = useState("login"); // "login" | "register"
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [mounted, setMounted] = useState(false);

  // entrance animation
  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  // Reset captcha state on tab switch
  const switchTab = (t) => {
    setTab(t);
    setCaptchaPassed(false);
  };

  return (
    <div style={styles.page}>
      {/* Animated gradient background */}
      <div style={styles.bgGradient} />
      <Particles />

      {/* Decorative plane silhouette */}
      <div style={styles.planeDecor}>✈</div>

      {/* Card */}
      <div
        style={{
          ...styles.card,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(24px)",
        }}
      >
        {/* Logo / Brand */}
        <div style={styles.brand}>
          <span style={styles.brandIcon}>✈</span>
          <h1 style={styles.brandName}>FlyDreamAir</h1>
          <p style={styles.brandTagline}>Your journey begins here</p>
        </div>

        {/* Tab switcher */}
        <div style={styles.tabs}>
          <button
            type="button"
            onClick={() => switchTab("login")}
            style={{
              ...styles.tabBtn,
              ...(tab === "login" ? styles.tabBtnActive : {}),
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchTab("register")}
            style={{
              ...styles.tabBtn,
              ...(tab === "register" ? styles.tabBtnActive : {}),
            }}
          >
            Register
          </button>
          {/* Sliding indicator */}
          <div
            style={{
              ...styles.tabIndicator,
              left: tab === "login" ? "4px" : "50%",
            }}
          />
        </div>

        {/* Forms */}
        {tab === "login" ? (
          <LoginForm onLoginSuccess={onLoginSuccess} />
        ) : (
          <RegisterForm captchaPassed={captchaPassed} onCaptchaVerify={setCaptchaPassed} />
        )}
      </div>

      {/* Footer */}
      <p style={styles.footer}>
        © 2026 FlyDreamAir · Safe · Comfortable · Reliable
      </p>
    </div>
  );
}

// ---- Login Form ----
function LoginForm({ onLoginSuccess }) {
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!account || !password) {
      setMsg({ type: "error", text: "Please fill in all fields." });
      return;
    }
    setMsg({ type: "success", text: "Welcome back! Redirecting..." });
    setTimeout(() => {
      if (onLoginSuccess) onLoginSuccess(account);
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <InputField
        label="Account / Email"
        type="text"
        placeholder="Enter your account"
        value={account}
        onChange={(e) => setAccount(e.target.value)}
      />
      <InputField
        label="Password"
        type={showPass ? "text" : "password"}
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        suffix={
          <button type="button" onClick={() => setShowPass(!showPass)} style={styles.eyeBtn}>
            {showPass ? "Hide" : "Show"}
          </button>
        }
      />

      {/* Forgot password */}
      <div style={styles.forgotRow}>
        <span
          style={styles.forgotLink}
          onClick={() => alert("Password reset link will be sent to your email.")}
        >
          Forgot password?
        </span>
      </div>

      {msg && <Message type={msg.type} text={msg.text} />}

      <button type="submit" style={styles.submitBtn}>
        Sign In
      </button>

      <div style={styles.divider}>
        <span style={styles.dividerLine} />
        <span style={styles.dividerText}>or continue with</span>
        <span style={styles.dividerLine} />
      </div>

      <div style={styles.socialRow}>
        <SocialBtn label="Google" />
        <SocialBtn label="Facebook" />
      </div>
    </form>
  );
}

// ---- Register Form ----
function RegisterForm({ captchaPassed, onCaptchaVerify }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [msg, setMsg] = useState(null);

  const strength = getStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !confirm) {
      setMsg({ type: "error", text: "Please fill in all fields." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (password !== confirm) {
      setMsg({ type: "error", text: "Passwords do not match." });
      return;
    }
    if (strength.score < 2) {
      setMsg({ type: "error", text: "Password is too weak." });
      return;
    }
    if (!captchaPassed) {
      setMsg({ type: "error", text: "Please complete the human verification." });
      return;
    }
    setMsg({ type: "success", text: "Account created! Welcome aboard." });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <InputField
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <InputField
        label="Password"
        type={showPass ? "text" : "password"}
        placeholder="Create a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        suffix={
          <button type="button" onClick={() => setShowPass(!showPass)} style={styles.eyeBtn}>
            {showPass ? "Hide" : "Show"}
          </button>
        }
      />

      {/* Password strength bar */}
      {password && (
        <div style={styles.strengthWrap}>
          <div style={styles.strengthBar}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  ...styles.strengthSegment,
                  background: i < strength.score ? strength.color : "#e5e7eb",
                }}
              />
            ))}
          </div>
          <span style={{ ...styles.strengthLabel, color: strength.color }}>
            {strength.label}
          </span>
        </div>
      )}

      <InputField
        label="Confirm Password"
        type={showConfirm ? "text" : "password"}
        placeholder="Re-enter your password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        suffix={
          <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={styles.eyeBtn}>
            {showConfirm ? "Hide" : "Show"}
          </button>
        }
        error={confirm && password !== confirm ? "Passwords do not match" : null}
      />

      {/* Human verification */}
      <div style={styles.fieldWrap}>
        <label style={styles.label}>Human Verification</label>
        <Captcha onVerify={onCaptchaVerify} />
      </div>

      {msg && <Message type={msg.type} text={msg.text} />}

      <button type="submit" style={styles.submitBtn}>
        Create Account
      </button>

      <p style={styles.terms}>
        By registering, you agree to our{" "}
        <span style={styles.termsLink}>Terms of Service</span> and{" "}
        <span style={styles.termsLink}>Privacy Policy</span>.
      </p>
    </form>
  );
}

// ---- Reusable InputField ----
function InputField({ label, type, placeholder, value, onChange, suffix, error }) {
  return (
    <div style={styles.fieldWrap}>
      <label style={styles.label}>{label}</label>
      <div style={styles.inputWrap}>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            ...styles.input,
            borderColor: error ? "#ef4444" : "#e5e7eb",
            paddingLeft: "12px",
            paddingRight: suffix ? "56px" : "12px",
          }}
        />
        {suffix && <div style={styles.inputSuffix}>{suffix}</div>}
      </div>
      {error && <span style={styles.errorText}>{error}</span>}
    </div>
  );
}

// ---- Message banner ----
function Message({ type, text }) {
  return (
    <div
      style={{
        ...styles.message,
        background: type === "success" ? "#dcfce7" : "#fee2e2",
        borderColor: type === "success" ? "#86efac" : "#fca5a5",
        color: type === "success" ? "#166534" : "#991b1b",
      }}
    >
      {text}
    </div>
  );
}

// ---- Social button ----
function SocialBtn({ label }) {
  return (
    <button type="button" style={styles.socialBtn}>
      {label}
    </button>
  );
}

// ---- Password strength helper ----
function getStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const levels = [
    { label: "Too weak", color: "#ef4444" },
    { label: "Weak", color: "#f97316" },
    { label: "Fair", color: "#eab308" },
    { label: "Strong", color: "#22c55e" },
    { label: "Very strong", color: "#16a34a" },
  ];
  return { score, ...levels[score] };
}

// ---- Styles ----
const styles = {
  // Page
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: "24px 16px",
  },
  bgGradient: {
    position: "fixed",
    inset: 0,
    background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 45%, #0369a1 100%)",
    zIndex: 0,
  },
  // Floating particles
  particleContainer: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    zIndex: 1,
  },
  particle: {
    position: "absolute",
    bottom: "-10px",
    borderRadius: "50%",
    background: "white",
    animation: "floatUp 15s linear infinite",
  },
  // Decorative plane
  planeDecor: {
    position: "fixed",
    top: "12%",
    right: "8%",
    fontSize: "80px",
    opacity: 0.06,
    transform: "rotate(-20deg)",
    zIndex: 1,
    userSelect: "none",
    pointerEvents: "none",
  },
  // Card
  card: {
    position: "relative",
    zIndex: 2,
    background: "rgba(255,255,255,0.97)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    boxShadow: "0 25px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.1)",
    width: "100%",
    maxWidth: "400px",
    padding: "36px 32px 28px",
    transition: "opacity 0.5s ease, transform 0.5s ease",
  },
  // Brand
  brand: {
    textAlign: "center",
    marginBottom: "24px",
  },
  brandIcon: {
    fontSize: "32px",
    display: "block",
    marginBottom: "4px",
  },
  brandName: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "800",
    background: "linear-gradient(90deg, #1d4ed8, #0ea5e9)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-0.5px",
  },
  brandTagline: {
    margin: "4px 0 0",
    fontSize: "12px",
    color: "#94a3b8",
    letterSpacing: "0.5px",
  },
  // Tabs
  tabs: {
    display: "flex",
    position: "relative",
    background: "#f1f5f9",
    borderRadius: "12px",
    padding: "4px",
    marginBottom: "24px",
  },
  tabBtn: {
    flex: 1,
    padding: "9px 0",
    border: "none",
    background: "transparent",
    borderRadius: "9px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    color: "#64748b",
    position: "relative",
    zIndex: 1,
    transition: "color 0.25s",
  },
  tabBtnActive: {
    color: "#1d4ed8",
    background: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
  },
  tabIndicator: {
    position: "absolute",
    top: "4px",
    bottom: "4px",
    width: "calc(50% - 4px)",
    background: "white",
    borderRadius: "9px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
    transition: "left 0.3s cubic-bezier(.4,0,.2,1)",
    display: "none", // hidden — we style the active button directly
  },
  // Form
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
  },
  inputWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  inputIcon: {
    position: "absolute",
    left: "12px",
    fontSize: "15px",
    zIndex: 1,
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "11px 12px 11px 36px",
    borderRadius: "10px",
    border: "1.5px solid #e5e7eb",
    fontSize: "14px",
    color: "#111827",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s",
    background: "#fafafa",
  },
  inputSuffix: {
    position: "absolute",
    right: "10px",
  },
  eyeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    color: "#6b7280",
    padding: "4px 6px",
    lineHeight: 1,
    letterSpacing: "0.3px",
  },
  errorText: {
    fontSize: "12px",
    color: "#ef4444",
    marginTop: "2px",
  },
  // Forgot
  forgotRow: {
    textAlign: "right",
    marginTop: "-6px",
  },
  forgotLink: {
    fontSize: "12px",
    color: "#3b82f6",
    cursor: "pointer",
    fontWeight: "500",
    textDecoration: "underline",
    textUnderlineOffset: "2px",
  },
  // Message
  message: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid",
    fontSize: "13px",
    fontWeight: "500",
  },
  // Submit button
  submitBtn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(90deg, #1d4ed8, #0ea5e9)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.3px",
    boxShadow: "0 4px 14px rgba(29,78,216,0.4)",
    transition: "opacity 0.2s, transform 0.1s",
    marginTop: "4px",
  },
  submitBtnIcon: {
    marginRight: "6px",
  },
  // Divider
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    margin: "2px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#e5e7eb",
    display: "block",
  },
  dividerText: {
    fontSize: "12px",
    color: "#9ca3af",
    whiteSpace: "nowrap",
  },
  // Social
  socialRow: {
    display: "flex",
    gap: "10px",
  },
  socialBtn: {
    flex: 1,
    padding: "10px",
    background: "white",
    border: "1.5px solid #e5e7eb",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  // Password strength
  strengthWrap: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "-6px",
  },
  strengthBar: {
    display: "flex",
    gap: "4px",
    flex: 1,
  },
  strengthSegment: {
    flex: 1,
    height: "4px",
    borderRadius: "2px",
    transition: "background 0.3s",
  },
  strengthLabel: {
    fontSize: "12px",
    fontWeight: "600",
    minWidth: "70px",
  },
  // Captcha
  captchaRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#f8fafc",
    border: "1.5px solid #e5e7eb",
    borderRadius: "10px",
    padding: "10px 12px",
  },
  captchaLabel: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#1d4ed8",
    whiteSpace: "nowrap",
    letterSpacing: "1px",
  },
  captchaInput: {
    flex: 1,
    padding: "6px 10px",
    borderRadius: "7px",
    border: "1.5px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
    width: "60px",
    textAlign: "center",
  },
  captchaBtn: {
    padding: "6px 14px",
    background: "linear-gradient(90deg, #1d4ed8, #0ea5e9)",
    color: "white",
    border: "none",
    borderRadius: "7px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  captchaOk: {
    color: "#22c55e",
    fontWeight: "700",
    fontSize: "16px",
  },
  captchaFail: {
    color: "#ef4444",
    fontSize: "12px",
    fontWeight: "600",
    whiteSpace: "nowrap",
  },
  // Terms
  terms: {
    fontSize: "11px",
    color: "#9ca3af",
    textAlign: "center",
    margin: "2px 0 0",
    lineHeight: "1.5",
  },
  termsLink: {
    color: "#3b82f6",
    cursor: "pointer",
    textDecoration: "underline",
    textUnderlineOffset: "2px",
  },
  // Footer
  footer: {
    position: "relative",
    zIndex: 2,
    marginTop: "20px",
    fontSize: "11px",
    color: "rgba(255,255,255,0.35)",
    letterSpacing: "0.5px",
  },
};

// Inject keyframe animation for floating particles
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes floatUp {
    0%   { transform: translateY(100vh) scale(0.8); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 0.6; }
    100% { transform: translateY(-20px) scale(1.1); opacity: 0; }
  }
  input:focus {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
    background: white !important;
  }
  button[type="submit"]:hover {
    opacity: 0.92;
    transform: translateY(-1px);
  }
`;
document.head.appendChild(styleSheet);
