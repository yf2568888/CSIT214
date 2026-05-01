import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { saveUser } from "../../types/auth";
import InputField from "./InputField";
import Message, { type MessageType } from "./Message";
import SocialButton from "./SocialButton";
import { styles } from "./styles";

interface Banner {
  type: MessageType;
  text: string;
}

export default function LoginForm() {
  const navigate = useNavigate();
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [msg, setMsg] = useState<Banner | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!account || !password) {
      setMsg({ type: "error", text: "Please fill in all fields." });
      return;
    }
    setMsg({ type: "success", text: "Welcome back! Redirecting..." });
    saveUser({ account });
    setTimeout(() => navigate("/home"), 800);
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
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            style={styles.eyeBtn}
          >
            {showPass ? "Hide" : "Show"}
          </button>
        }
      />

      <div style={styles.forgotRow}>
        <span
          style={styles.forgotLink}
          onClick={() =>
            window.alert("Password reset link will be sent to your email.")
          }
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
        <SocialButton label="Google" />
        <SocialButton label="Facebook" />
      </div>
    </form>
  );
}
