import { PROMOS } from "./data";
import SectionHeader from "./SectionHeader";
import { s } from "./styles";

export default function PromoSection() {
  return (
    <section style={s.section}>
      <SectionHeader title="Special Offers" sub="Limited-time deals curated for you" />
      <div style={s.promoGrid}>
        {PROMOS.map((p) => (
          <div key={p.title} style={{ ...s.promoCard, background: p.bg }}>
            <span style={{ ...s.promoTag, background: p.accent, color: "#0f172a" }}>
              {p.tag}
            </span>
            <h3 style={s.promoTitle}>{p.title}</h3>
            <p style={{ ...s.promoPrice, color: p.accent }}>{p.sub}</p>
            <p style={s.promoDetail}>{p.detail}</p>
            <button
              type="button"
              style={{ ...s.promoBtn, borderColor: p.accent, color: p.accent }}
            >
              View Deal
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
