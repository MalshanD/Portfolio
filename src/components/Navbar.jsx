import { NavLink } from "react-router-dom";
import { useScrollDirection } from "@/hooks/useScrollProgress";
import { PAGES } from "@/data/portfolio";

// Sticky top nav with mix-blend-difference (works over both cream and dark
// sections) and hide-on-scroll-down / show-on-scroll-up behaviour.
export function Navbar() {
  const hidden = useScrollDirection({ threshold: 10 });

  return (
    <nav className={`nav-bar print-hide ${hidden ? "is-hidden" : ""}`}>
      <NavLink to="/" className="brand" aria-label="Home">
        <span className="dot" />
        <span>MS · PORTFOLIO / 2026</span>
      </NavLink>
      <ul>
        {PAGES.filter((p) => p.slug !== "/").map((p) => (
          <li key={p.slug}>
            <NavLink
              to={p.slug}
              end={p.slug === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {p.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
