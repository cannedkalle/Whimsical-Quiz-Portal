import PortalNav from "./PortalNav";
import GameMotif from "./GameMotif";

/* Tango Cards header (gallery, series, packs): PortalNav, the game's
 * motif band, then the title row. The band is Tango's per-game world
 * (identity phase 3); Topbar is Tango-only, so it rides here and
 * every Tango screen carries it. */
export default function Topbar({ eyebrow, title, stats }) {
  return (
    <>
    <PortalNav />
    <GameMotif game="tango-cards" />
    <header className="topbar app-topbar">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <div className="stats" aria-label="Gallery counts">
          {stats.map((stat) => (
            <span key={stat}>{stat}</span>
          ))}
        </div>
      </div>
    </header>
    </>
  );
}
