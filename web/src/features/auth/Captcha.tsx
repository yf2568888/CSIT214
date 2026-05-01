import { useState } from "react";
import { styles } from "./styles";

type Status = "idle" | "ok" | "fail";

interface Props {
  onVerify: (passed: boolean) => void;
}

export default function Captcha({ onVerify }: Props) {
  const [num1] = useState(() => Math.floor(Math.random() * 9) + 1);
  const [num2] = useState(() => Math.floor(Math.random() * 9) + 1);
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const check = () => {
    if (Number.parseInt(answer, 10) === num1 + num2) {
      setStatus("ok");
      onVerify(true);
    } else {
      setStatus("fail");
      onVerify(false);
      setAnswer("");
    }
  };

  const borderColor =
    status === "ok" ? "#22c55e" : status === "fail" ? "#ef4444" : "#d1d5db";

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
        style={{ ...styles.captchaInput, borderColor }}
      />
      <button type="button" onClick={check} style={styles.captchaBtn}>
        Verify
      </button>
      {status === "ok" && <span style={styles.captchaOk}>✓</span>}
      {status === "fail" && <span style={styles.captchaFail}>✗ Try again</span>}
    </div>
  );
}
