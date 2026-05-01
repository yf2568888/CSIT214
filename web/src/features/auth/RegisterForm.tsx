import { useState, type FormEvent } from "react";
import Captcha from "./Captcha";
import InputField from "./InputField";
import Message, { type MessageType } from "./Message";
import { getStrength } from "./strength";
import { styles } from "./styles";

interface Banner {
  type: MessageType;
  text: string;
}

interface Props {
  captchaPassed: boolean;
  onCaptchaVerify: (passed: boolean) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm({ captchaPassed, onCaptchaVerify }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [msg, setMsg] = useState<Banner | null>(null);

  const strength = getStrength(password);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password || !confirm) {
      setMsg({ type: "error", text: "Please fill in all fields." });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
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
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            style={styles.eyeBtn}
          >
            {showPass ? "Hide" : "Show"}
          </button>
        }
      />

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
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            style={styles.eyeBtn}
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        }
        error={confirm && password !== confirm ? "Passwords do not match" : null}
      />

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
