import { styles } from "./styles";

export type MessageType = "success" | "error";

interface Props {
  type: MessageType;
  text: string;
}

export default function Message({ type, text }: Props) {
  const tone =
    type === "success"
      ? { background: "#dcfce7", borderColor: "#86efac", color: "#166534" }
      : { background: "#fee2e2", borderColor: "#fca5a5", color: "#991b1b" };

  return <div style={{ ...styles.message, ...tone }}>{text}</div>;
}
