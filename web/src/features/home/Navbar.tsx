import { useState } from "react";
import { NAV_ITEMS } from "./data";
import { s } from "./styles";

interface Props {
  user: string;
  onSignOut: () => void;
}

export default function Navbar({ user, onSignOut }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("home");

  return (
    <nav style={s.nav}>
      <div style={s.navInner}>
        <div style={s.logo}>
          <span style={s.logoMark}>F</span>
          <span style={s.logoText}>FlyDreamAir</span>
        </div>

        <div style={s.navLinks}>
          {NAV_ITEMS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              style={{ ...s.navLink, ...(activeNav === key ? s.navLinkActive : {}) }}
              onClick={() => setActiveNav(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={s.navUser}>
          <span style={s.navUserName}>Welcome, {user || "Guest"}</span>
          <button type="button" style={s.signOutBtn} onClick={onSignOut}>
            Sign Out
          </button>
        </div>

        <button
          type="button"
          style={s.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span style={s.bar} />
          <span style={s.bar} />
          <span style={s.bar} />
        </button>
      </div>

      {menuOpen && (
        <div style={s.mobileMenu}>
          {NAV_ITEMS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              style={s.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </button>
          ))}
          <button type="button" style={s.mobileLink} onClick={onSignOut}>
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
}
