import { FEATURES } from "./data";
import SectionHeader from "./SectionHeader";
import { s } from "./styles";

export default function WhySection() {
  return (
    <section style={{ ...s.section, ...s.sectionAlt }}>
      <SectionHeader title="Why FlyDreamAir" sub="A better way to travel" />
      <div style={s.featGrid}>
        {FEATURES.map((f) => (
          <div key={f.title} style={s.featCard}>
            <div style={s.featDot} />
            <h4 style={s.featTitle}>{f.title}</h4>
            <p style={s.featDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
