import PageHero from "../components/PageHero.jsx";
import { useUserState } from "../state/userState.jsx";
import { LocationSetup } from "./TodayWidgets.jsx";
import { ThemeToggle } from "../components/Layout.jsx";

// One place for the visitor's settings (they are kept on this device).
export default function Settings() {
  const { state, updateSettings } = useUserState();
  const s = state.settings;
  return (
    <section className="th sec">
      <PageHero kicker="Your account" title="Settings">
        <p>These settings are saved on this device.</p>
      </PageHero>

      <div className="card set-card">
        <h2 className="sec-title">Appearance</h2>
        <div className="set-row"><span>Dark mode</span><ThemeToggle /></div>
      </div>

      <div className="card set-card">
        <h2 className="sec-title">Prayer times</h2>
        <p className="muted small">{s.prayer_location ? `Now using: ${s.prayer_location.label}` : "No city set yet."}</p>
        <LocationSetup compact />
      </div>

      <div className="card set-card">
        <h2 className="sec-title">Quran reading</h2>
        <label className="set-row">
          <span>Arabic text size ({s.quran_font_size}px)</span>
          <input type="range" min="14" max="48" value={s.quran_font_size} onChange={(e) => updateSettings({ quran_font_size: Number(e.target.value) })} />
        </label>
        <label className="set-row">
          <span>Show the English translation</span>
          <input type="checkbox" checked={s.quran_show_translation} onChange={(e) => updateSettings({ quran_show_translation: e.target.checked })} />
        </label>
      </div>
    </section>
  );
}
