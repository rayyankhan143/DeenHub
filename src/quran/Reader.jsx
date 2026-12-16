import { HeartButton } from "../state/bookmarks.jsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { cleanTranslation, getChapters, getJuzs, getTranslations, loadVerses, FALLBACK_TRANSLATIONS } from "./api.js";
import { playAyah, startRecitation, togglePlay, updateKeys, useRecitation } from "./audio.js";
import { useUserState } from "../state/userState.jsx";
import { ChevronLeft, ChevronRight, ErrorCard, LinkIcon, PauseIcon, PlayIcon } from "./bits.jsx";
import NotFound from "../pages/NotFound.jsx";
import { useQuranPageXp } from "./readXp.js";

const BISMILLAH = "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";
const anchor = (key) => {
  const [c, v] = key.split(":");
  return `surah-${c}-ayah-${v}`;
};

export default function Reader({ kind }) {
  const { id: rawId } = useParams();
  const id = Number(rawId);
  const valid = Number.isInteger(id) && id >= 1 && id <= (kind === "juz" ? 30 : 114);
  if (!valid) return <NotFound />;
  return <ReaderInner key={kind + id} kind={kind} id={id} />;
}

function ReaderInner({ kind, id }) {
  const { state, updateSettings } = useUserState();
  const { hash } = useLocation();
  const settings = state.settings;
  // 131 was the old default but quran.com no longer offers it; use Saheeh International.
  const translationId = settings.default_translation_id === 131 ? 20 : settings.default_translation_id;
  const showTranslation = settings.quran_show_translation;
  const fontSize = Math.min(48, Math.max(14, settings.quran_font_size || 22));

  const [chapters, setChapters] = useState([]);
  const [juz, setJuz] = useState(null);
  const [translations, setTranslations] = useState(FALLBACK_TRANSLATIONS);
  const [verses, setVerses] = useState([]);
  const [total, setTotal] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [copied, setCopied] = useState("");

  useQuranPageXp(verses);
  const rec = useRecitation();
  const isThisSource = rec.active && rec.source?.kind === kind && rec.source?.id === id;
  const playingKey = isThisSource ? rec.keys[rec.index] : null;

  useEffect(() => {
    getChapters().then(setChapters).catch(() => {});
    getTranslations().then(setTranslations);
    if (kind === "juz") getJuzs().then((list) => setJuz(list.find((j) => j.juz_number === id) || null)).catch(() => {});
  }, [kind, id]);

  // Load the verses, page by page.
  useEffect(() => {
    const ctrl = { aborted: false };
    setError(null);
    loadVerses({
      kind,
      id,
      translationId: translationId,
      signal: ctrl,
      onPage: (list, pagination) => {
        if (ctrl.aborted) return;
        setVerses(list);
        if (pagination?.total_records) setTotal(pagination.total_records);
      },
    }).catch((e) => !ctrl.aborted && setError(e));
    return () => {
      ctrl.aborted = true;
    };
  }, [kind, id, translationId, attempt]);

  const chapter = kind === "chapter" ? chapters.find((c) => c.id === id) : null;
  const byId = useMemo(() => new Map(chapters.map((c) => [c.id, c])), [chapters]);
  const loadedAll = total != null && verses.length >= total;

  // Jump to an ayah from a link like /quran/2#surah-2-ayah-255 once it has loaded.
  const jumped = useRef(false);
  useEffect(() => {
    if (jumped.current || !hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      jumped.current = true;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [hash, verses]);

  // Keep the ayah being recited on screen.
  useEffect(() => {
    if (!playingKey) return;
    const el = document.getElementById(anchor(playingKey));
    if (!el) return;
    const r = el.getBoundingClientRect();
    const h = window.innerHeight;
    if (r.top < 120 || r.bottom > h - 160) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [playingKey]);

  const title =
    kind === "chapter" ? chapter?.name_simple || `Surah ${id}` : `Juz ${id}`;

  const listen = (startKey) => {
    if (!verses.length) return;
    if (isThisSource && rec.urls.size) {
      if (startKey) return playAyah(startKey);
      return togglePlay();
    }
    startRecitation({
      source: { kind, id, title },
      keys: verses.map((v) => v.verse_key),
      startKey,
      reciterId: settings.preferred_reciter_id || 7,
    });
  };

  // Verses load page by page; give the player the full list once it is in.
  useEffect(() => {
    if (isThisSource && loadedAll) updateKeys(verses.map((v) => v.verse_key));
  }, [loadedAll, isThisSource]); // eslint-disable-line react-hooks/exhaustive-deps

  const copyLink = async (key) => {
    const url = `${window.location.origin}${window.location.pathname}#${anchor(key)}`;
    window.history.replaceState(null, "", `#${anchor(key)}`);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(key);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      // Clipboard not allowed: the address bar now has the link anyway.
    }
  };

  const groups = useMemo(() => {
    const options = new Map();
    for (const t of translations) {
      if (!options.has(t.language)) options.set(t.language, []);
      options.get(t.language).push(t);
    }
    if (!translations.some((t) => t.id === translationId)) {
      options.set("Current", [{ id: translationId, name: `Translation ${translationId}` }]);
    }
    return [...options.entries()];
  }, [translations, translationId]);

  const translationName = translations.find((t) => t.id === translationId)?.name;
  const prev = id > 1 ? id - 1 : null;
  const next = id < (kind === "juz" ? 30 : 114) ? id + 1 : null;
  const base = kind === "juz" ? "/quran/juz/" : "/quran/";

  const playingHere = isThisSource && rec.playing;

  return (
    <section className="q-reader" style={{ "--q-ar": `${fontSize}px` }}>
      <div className="q-crumbs">
        <Link to={kind === "juz" ? "/quran?view=juz" : "/quran"} className="q-back"><ChevronLeft /> All {kind === "juz" ? "Juz" : "Surahs"}</Link>
      </div>

      <header className="q-title card">
        {kind === "chapter" ? (
          <>
            <p className="arabic q-title-ar" lang="ar">{chapter?.name_arabic || ""}</p>
            <h1>{id}. {title}</h1>
            <p className="muted">
              {chapter ? `${chapter.translated_name?.name} · ${chapter.revelation_place === "madinah" ? "Madinah" : "Makkah"} · ${chapter.verses_count} ayat` : " "}
            </p>
          </>
        ) : (
          <>
            <p className="arabic q-title-ar" lang="ar">الجزء {id.toLocaleString("ar-EG")}</p>
            <h1>Juz {id}</h1>
            <p className="muted">
              {juz && byId.size
                ? Object.keys(juz.verse_mapping).map((c) => `${byId.get(+c)?.name_simple || c} ${juz.verse_mapping[c]}`).join(" · ")
                : " "}
            </p>
          </>
        )}
        <button type="button" className="btn btn-primary" onClick={() => listen()} disabled={!verses.length}>
          {playingHere ? <PauseIcon /> : <PlayIcon />}
          {playingHere ? "Pause" : isThisSource ? "Resume" : "Listen"}
        </button>
      </header>

      <div className="q-controls" role="toolbar" aria-label="Reading settings">
        <label className="q-ctl q-font">
          <span className="q-ctl-label">Text size</span>
          <span className="q-font-row">
            <span className="arabic q-a-small" aria-hidden="true">ا</span>
            <input
              type="range"
              min="14"
              max="48"
              step="1"
              value={fontSize}
              onChange={(e) => updateSettings({ quran_font_size: Number(e.target.value) })}
              aria-label="Arabic text size"
            />
            <span className="arabic q-a-big" aria-hidden="true">ا</span>
            <span className="q-font-val">{fontSize}px</span>
          </span>
        </label>
        <label className="q-ctl q-switch">
          <span className="q-ctl-label">Translation</span>
          <button
            type="button"
            role="switch"
            aria-checked={showTranslation}
            className={"q-toggle" + (showTranslation ? " on" : "")}
            onClick={() => updateSettings({ quran_show_translation: !showTranslation })}
            aria-label="Show translation"
          >
            <span />
          </button>
        </label>
        <label className="q-ctl q-lang">
          <span className="q-ctl-label">Language</span>
          <select
            value={translationId}
            onChange={(e) => updateSettings({ default_translation_id: Number(e.target.value) })}
            disabled={!showTranslation}
          >
            {groups.map(([lang, list]) => (
              <optgroup key={lang} label={lang}>
                {list.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      {error && !verses.length ? (
        <ErrorCard what={kind === "juz" ? "this Juz" : "this Surah"} onRetry={() => setAttempt((a) => a + 1)} />
      ) : !verses.length ? (
        <div className="q-verses" aria-label="Loading">
          {Array.from({ length: 4 }, (_, i) => <div key={i} className="q-ayah q-skel tall" />)}
        </div>
      ) : (
        <div className="q-verses">
          {verses.map((v, i) => {
            const [c, n] = v.verse_key.split(":").map(Number);
            const newSurah = kind === "juz" && (i === 0 || verses[i - 1].verse_key.split(":")[0] !== String(c));
            const ch = byId.get(c);
            const showBismillah = n === 1 && c !== 1 && c !== 9;
            const translation = v.translations?.[0]?.text;
            const playing = playingKey === v.verse_key;
            return (
              <div key={v.verse_key} className="q-ayah-wrap">
                {newSurah ? (
                  <Link to={`/quran/${c}`} className="q-surah-break">
                    <span>{c}. {ch?.name_simple || `Surah ${c}`}</span>
                    <span className="arabic" lang="ar">{ch?.name_arabic}</span>
                  </Link>
                ) : null}
                {showBismillah ? <p className="arabic q-bismillah" lang="ar">{BISMILLAH}</p> : null}
                <article id={anchor(v.verse_key)} data-page={v.page_number || undefined} className={"q-ayah" + (playing ? " playing" : "")}>
                  <div className="q-ayah-bar">
                    <button type="button" className="q-key" onClick={() => copyLink(v.verse_key)} title="Copy a link to this ayah">
                      <LinkIcon /> {copied === v.verse_key ? "Link copied" : v.verse_key}
                    </button>
                    <span className="q-bar-right">
                    <HeartButton
                      kind="ayah"
                      refId={v.verse_key}
                      label={`${ch?.name_simple || "Surah " + c} ${v.verse_key}`}
                      link={`/quran/${c}#${anchor(v.verse_key)}`}
                    />
                    <button
                      type="button"
                      className="q-ayah-play"
                      onClick={() => (playing ? togglePlay() : listen(v.verse_key))}
                      aria-label={playing && rec.playing ? `Pause ayah ${v.verse_key}` : `Play from ayah ${v.verse_key}`}
                    >
                      {playing && rec.playing ? <PauseIcon width={15} height={15} /> : <PlayIcon width={15} height={15} />}
                    </button>
                    </span>
                  </div>
                  <p className="arabic q-ar" lang="ar">
                    {v.text_uthmani} <span className="q-end" aria-label={`ayah ${n}`}>{n.toLocaleString("ar-EG")}</span>
                  </p>
                  {showTranslation && translation ? <p className="q-tr" dir="auto">{cleanTranslation(translation)}</p> : null}
                </article>
              </div>
            );
          })}
          {!loadedAll && !error ? <p className="muted center small">Loading more ayat…</p> : null}
          {error && verses.length ? (
            <button type="button" className="btn btn-ghost" onClick={() => setAttempt((a) => a + 1)}>Some ayat didn’t load. Try again</button>
          ) : null}
        </div>
      )}

      {loadedAll ? (
        <nav className="q-pager">
          {prev ? <Link className="btn btn-ghost" to={base + prev}><ChevronLeft /> {kind === "juz" ? `Juz ${prev}` : byId.get(prev)?.name_simple || "Previous"}</Link> : <span />}
          {next ? <Link className="btn btn-ghost" to={base + next}>{kind === "juz" ? `Juz ${next}` : byId.get(next)?.name_simple || "Next"} <ChevronRight /></Link> : <span />}
        </nav>
      ) : null}

      <p className="muted small q-credit">
        Arabic text (Uthmani) and translation{translationName && showTranslation ? ` (${translationName})` : ""} from{" "}
        <a href="https://quran.com" target="_blank" rel="noreferrer">Quran.com</a>.
      </p>
      {rec.active ? <div className="q-player-space" aria-hidden="true" /> : null}
    </section>
  );
}
