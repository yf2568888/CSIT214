import { FOOTER_GROUPS } from "./data";
import { s } from "./styles";

export default function SiteFooter() {
  return (
    <footer style={s.footer}>
      <div style={s.footerInner}>
        <div style={s.footerBrand}>
          <span style={s.footerLogo}>FlyDreamAir</span>
          <p style={s.footerTagline}>Safe · Comfortable · Reliable</p>
        </div>
        <div style={s.footerLinks}>
          {FOOTER_GROUPS.map(([group, links]) => (
            <div key={group}>
              <h5 style={s.footerGroupTitle}>{group}</h5>
              {links.map((l) => (
                <p key={l} style={s.footerLink}>
                  {l}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={s.footerBottom}>
        <span>© 2026 FlyDreamAir Pty Ltd. All rights reserved.</span>
        <span style={{ marginLeft: 24 }}>ABN 12 345 678 901</span>
      </div>
    </footer>
  );
}
