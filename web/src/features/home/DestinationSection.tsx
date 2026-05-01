import { DESTINATIONS } from "./data";
import SectionHeader from "./SectionHeader";
import { s } from "./styles";

export default function DestinationSection() {
  return (
    <section style={{ ...s.section, ...s.sectionAlt }}>
      <SectionHeader title="Popular Destinations" sub="Where will you fly next?" />
      <div style={s.destGrid}>
        {DESTINATIONS.map((d) => (
          <div key={d.code} style={s.destCard}>
            <div
              style={{
                ...s.destVisual,
                background: `linear-gradient(135deg, ${d.color}22, ${d.color}55)`,
                borderTop: `3px solid ${d.color}`,
              }}
            >
              <span style={{ ...s.destCode, color: d.color }}>{d.code}</span>
            </div>
            <div style={s.destBody}>
              <h4 style={s.destCity}>{d.city}</h4>
              <p style={s.destTagline}>{d.tagline}</p>
              <div style={s.destFooter}>
                <span style={s.destFrom}>From {d.from}</span>
                <button
                  type="button"
                  style={{ ...s.destBtn, borderColor: d.color, color: d.color }}
                >
                  Book
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
