import PageHero from "../components/PageHero.jsx";
import { useUserState } from "../state/userState.jsx";
import { LocationSetup, MethodSetup } from "./TodayWidgets.jsx";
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

      <div className="card set-card" id="location">
        <h2 className="sec-title">Your location</h2>
        <p className="set-now">
          {s.prayer_location ? <>📍 <b>{s.prayer_location.label || s.prayer_location.city}</b></> : <span className="muted">No location set yet.</span>}
        </p>
        <p className="muted small">Set it once here. Prayer times, prayer alerts, Qibla, mosques near you and Ramadan times all use it.</p>
        <LocationSetup compact />
      </div>

      <div className="card set-card" id="prayer-method">
        <h2 className="sec-title">Salah time calculation</h2>
        <p className="muted small">Different countries calculate Fajr and Isha a little differently. When you set your location we pick your country's usual method; change it here if your mosque uses another.</p>
        <MethodSetup />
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
