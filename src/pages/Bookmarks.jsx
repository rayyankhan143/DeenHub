import { Link } from "react-router-dom";
import { HeartButton, useBookmarks } from "../state/bookmarks.jsx";
import "../compete/arena.css";

// Bookmarks Vault: every saved ayah and hadith. Tapping one opens it in place.
export default function Bookmarks() {
  const { items, loading } = useBookmarks();
  const ayat = items.filter((b) => b.kind === "ayah");
  const hadith = items.filter((b) => b.kind === "hadith");
  const Group = ({ title, list, empty }) => (
    <div className="arena-group">
      <h2 className="arena-group-title">{title} <span className="muted small">({list.length})</span></h2>
      {list.length === 0 ? <p className="muted">{empty}</p> : (
        <div className="vault-grid">
          {list.map((b, i) => (
            <div key={b.kind + b.ref} className="card vault-card anim-up" style={{ "--d": `${Math.min(i, 8) * 50}ms` }}>
              <Link to={b.link} className="vault-link">
                <strong>{b.label}</strong>
                <span className="muted small">Open →</span>
              </Link>
              <HeartButton kind={b.kind} refId={b.ref} label={b.label} link={b.link} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
  return (
    <section className="arena">
      <header className="anim-up">
        <span className="badge">❤️ Bookmarks Vault</span>
        <h1>Your bookmarks</h1>
        <p className="muted">Tap the heart on any ayah or hadith to save it here. Saved to your account, on every device.</p>
      </header>
      {loading ? <div className="card arena-skel" /> : (
        <>
          <Group title="Quran" list={ayat} empty="No ayat saved yet. Open a surah and tap the heart on an ayah." />
          <Group title="Hadith" list={hadith} empty="No hadith saved yet." />
        </>
      )}
    </section>
  );
}
