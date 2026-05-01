import { useEffect, useState } from "react";
import LoginForm from "../features/auth/LoginForm";
import Particles from "../features/auth/Particles";
import RegisterForm from "../features/auth/RegisterForm";
import { styles } from "../features/auth/styles";

type Tab = "login" | "register";

export default function LoginPage() {
  const [tab, setTab] = useState<Tab>("login");
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 50);
    return () => window.clearTimeout(id);
  }, []);

  const switchTab = (t: Tab) => {
    setTab(t);
    setCaptchaPassed(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.bgGradient} />
      <Particles />

      <div style={styles.planeDecor}>✈</div>

      <div
        style={{
          ...styles.card,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <div style={styles.brand}>
          <span style={styles.brandIcon}>✈</span>
          <h1 style={styles.brandName}>FlyDreamAir</h1>
          <p style={styles.brandTagline}>Your journey begins here</p>
        </div>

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
        </div>

        {tab === "login" ? (
          <LoginForm />
        ) : (
          <RegisterForm
            captchaPassed={captchaPassed}
            onCaptchaVerify={setCaptchaPassed}
          />
        )}
      </div>

      <p style={styles.footer}>
        © 2026 FlyDreamAir · Safe · Comfortable · Reliable
      </p>
    </div>
  );
}
