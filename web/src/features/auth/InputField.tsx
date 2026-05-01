import type { ChangeEvent, ReactNode } from "react";
import { styles } from "./styles";

interface Props {
  label: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  suffix?: ReactNode;
  error?: string | null;
}

export default function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
  suffix,
  error,
}: Props) {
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
