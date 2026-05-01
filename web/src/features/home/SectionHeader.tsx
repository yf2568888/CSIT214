import { s } from "./styles";

interface Props {
  title: string;
  sub: string;
}

export default function SectionHeader({ title, sub }: Props) {
  return (
    <div style={s.sectionHeader}>
      <h2 style={s.sectionTitle}>{title}</h2>
      <p style={s.sectionSub}>{sub}</p>
    </div>
  );
}
