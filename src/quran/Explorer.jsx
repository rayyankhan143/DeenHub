import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getChapters, getJuzs } from "./api.js";
import { ErrorCard, MakkahIcon, MadinahIcon, SearchIcon } from "./bits.jsx";
import PageHero from "../components/PageHero.jsx";
import OfflineQuran from "./OfflineQuran.jsx";

// Makes "Al-Fātiĥah", "al fatiha" and "Alfatihah" all match each other.
const simplify = (s = "") =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9؀-ۿ]/g, "");

// Arabic names come with harakat in some fonts; strip them for matching.
const plainArabic = (s = "") => s.replace(/[ً-ٰٟۖ-ۭ]/g, "");

function useLoad(fn) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    setError(null);
    fn()
      .then((d) => live && setData(d))
      .catch((e) => live && setError(e));
    return () => {
      live = false;
    };
  }, [attempt]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, error, retry: () => setAttempt((a) => a + 1) };
}

export default function Explorer() {
  const [params, setParams] = useSearchParams();
  const view = params.get("view") === "juz" ? "juz" : "surah";
  const [query, setQuery] = useState("");
  const chapters = useLoad(getChapters);
  const juzs = useLoad(getJuzs);

  const setView = (v) => setParams(v === "juz" ? { view: "juz" } : {}, { replace: true });

  const q = simplify(query);
  const qAr = plainArabic(query.trim());

  const matches = (c) => {
    if (!query.trim()) return true;
    if (/^\d+$/.test(query.trim())) return String(c.id) === query.trim();
    return (
      simplify(c.name_simple).includes(q) ||
      simplify(c.name_complex).includes(q) ||
      simplify(c.translated_name?.name).includes(q) ||
      (qAr && plainArabic(c.name_arabic).includes(qAr))
    );
  };

  const surahs = useMemo(() => (chapters.data || []).filter(matches), [chapters.data, query]); // eslint-disable-line

  const byId = useMemo(() => new Map((chapters.data || []).map((c) => [c.id, c])), [chapters.data]);

  const juzList = useMemo(() => {
    const list = juzs.data || Array.from({ length: 30 }, (_, i) => ({ juz_number: i + 1, verse_mapping: {} }));
    if (!query.trim()) return list;
    if (/^\d+$/.test(query.trim())) return list.filter((j) => String(j.juz_number) === query.trim());
    return list.filter((j) => Object.keys(j.verse_mapping || {}).some((id) => byId.has(+id) && matches(byId.get(+id))));
  }, [juzs.data, query, byId]); // eslint-disable-line

  return (
    <section className="q-explorer">
      <PageHero kicker="Quran" title="The Noble Quran" arabic="القرآن الكريم">
        Read and listen to all 114 Surahs, with translation and recitation from quran.com.
      </PageHero>

      <OfflineQuran />

      <div className="q-toolbar">
        <div className="tabs q-tabs" role="tablist" aria-label="Browse by">
          <button type="button" role="tab" aria-selected={view === "surah"} className={"tab" + (view === "surah" ? " active" : "")} onClick={() => setView("surah")}>
            Surah
          </button>
          <button type="button" role="tab" aria-selected={view === "juz"} className={"tab" + (view === "juz" ? " active" : "")} onClick={() => setView("juz")}>
            Juz
          </button>
        </div>
        <label className="q-search">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={view === "juz" ? "Search a juz or surah" : "Search by name or number"}
            aria-label="Search"
          />
        </label>
      </div>

      {view === "surah" ? (
        chapters.error ? (
          <ErrorCard onRetry={chapters.retry} what="the list of Surahs" />
        ) : !chapters.data ? (
          <SkeletonGrid />
        ) : surahs.length === 0 ? (
          <p className="muted center q-empty">No Surah matches “{query}”.</p>
        ) : (
          <div className="q-grid">
            {surahs.map((c) => (
              <Link key={c.id} to={`/quran/${c.id}`} className="q-surah">
                <span className="q-num">{c.id}</span>
                <span className="q-surah-main">
                  <span className="q-surah-name">{c.name_simple}</span>
                  <span className="q-surah-sub">{c.translated_name?.name}</span>
                </span>
                <span className="q-surah-side">
                  <span className="arabic q-surah-ar" lang="ar">{c.name_arabic}</span>
                  <span className="q-surah-meta" title={c.revelation_place === "madinah" ? "Revealed in Madinah" : "Revealed in Makkah"}>
                    {c.revelation_place === "madinah" ? <MadinahIcon /> : <MakkahIcon />}
                    {c.revelation_place === "madinah" ? "Madinah" : "Makkah"} · {c.verses_count} ayat
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )
      ) : juzs.error && !juzs.data ? (
        <ErrorCard onRetry={juzs.retry} what="the list of Juz" />
      ) : juzList.length === 0 ? (
        <p className="muted center q-empty">No Juz matches “{query}”.</p>
      ) : (
        <div className="q-grid q-juz-grid">
          {juzList.map((j) => {
            const ids = Object.keys(j.verse_mapping || {}).map(Number);
            const first = ids.length ? byId.get(ids[0]) : null;
            const startAyah = ids.length ? String(j.verse_mapping[ids[0]]).split("-")[0] : null;
            return (
              <Link key={j.juz_number} to={`/quran/juz/${j.juz_number}`} className="q-juz">
                <span className="q-juz-top">
                  <span className="q-juz-n">Juz {j.juz_number}</span>
                  {j.verses_count ? <span className="q-surah-meta">{j.verses_count} ayat</span> : null}
                </span>
                {first ? (
                  <span className="q-juz-start">Starts at {first.name_simple} {startAyah}</span>
                ) : null}
                {ids.length > 0 && byId.size > 0 ? (
                  <span className="q-juz-list">
                    {ids.map((id) => byId.get(id)?.name_simple).filter(Boolean).join(" · ")}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      )}

      <p className="muted small q-credit">
        Quran text, translations and recitations from <a href="https://quran.com" target="_blank" rel="noreferrer">Quran.com</a>.
      </p>
    </section>
  );
}

function SkeletonGrid() {
  return (
    <div className="q-grid" aria-label="Loading">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="q-surah q-skel" />
      ))}
    </div>
  );
}
