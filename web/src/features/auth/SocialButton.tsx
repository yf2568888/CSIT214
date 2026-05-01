import { styles } from "./styles";

interface Props {
  label: string;
}

export default function SocialButton({ label }: Props) {
  return (
    <button type="button" style={styles.socialBtn}>
      {label}
    </button>
  );
}
