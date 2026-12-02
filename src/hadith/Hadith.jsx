import { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { HeartButton } from "../state/bookmarks.jsx";
import BOOKS from "./books.json";
import { loadChapter } from "./api.js";
import { gradeFor } from "./grading.js";
import "./hadith.css";

// Hadith tab: the six books -> a book's chapters -> the hadiths of one chapter.
// Every hadith card shows its grade badge (see grading.js).
export default function Hadith() {
  return (
    <Routes>
      <Route index element={<BookGrid />} />
      <Route path="guide" element={<GradingGuide />} />
      <Route path=":bookId" element={<ChapterList />} />
      <Route path=":bookId/:chapterId" element={<ChapterView />} />
      <Route path="*" element={<Missing />} />
    </Routes>
  );
}

const findBook = (id) => BOOKS.find((b) => b.id === id);
const PAGE = 40;
const fmt = (n) => n.toLocaleString("en");

function Crumbs({ items }) {
  return (
    <nav className="hd-crumbs" aria-label="Breadcrumb">
      <Link to="/hadith">Hadith</Link>
      {items.map((it) => (
        <span key={it.label}>
          <span aria-hidden="true"> / </span>
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span>{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

function BookGrid() {
  return (
    <section className="hd">
      <header className="hd-head">
        <h1>Hadith</h1>
        <p className="arabic hd-head-ar" lang="ar">الحديث الشريف</p>
        <p className="lead">The six major collections. Every hadith shows its grade, so you always know how authentic it is.</p>
      </header>
      <div className="hd-books">
        {BOOKS.map((b) => (
          <Link key={b.id} to={`/hadith/${b.id}`} className="card hd-book">
            <p className="arabic hd-book-ar" lang="ar">{b.arabic}</p>
            <h2>{b.name}</h2>
            <p className="muted">{b.author} ({b.died})</p>
            <p className="hd-book-meta">{fmt(b.total)} hadith · {b.chapters.length} books</p>
          </Link>
        ))}
      </div>
      <GuideLink />
    </section>
  );
}

function ChapterList() {
  const { bookId } = useParams();
  const book = findBook(bookId);
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    if (!book) return [];
    const term = q.trim().toLowerCase();
    return term ? book.chapters.filter((c) => c[1].toLowerCase().includes(term) || String(c[0]) === term) : book.chapters;
  }, [book, q]);
  if (!book) return <Missing />;

  return (
    <section className="hd">
      <Crumbs items={[{ label: book.name }]} />
      <header className="hd-head">
        <h1>{book.name}</h1>
        <p className="arabic hd-head-ar" lang="ar">{book.arabic}</p>
        <p className="muted">{book.author} ({book.died}) · {fmt(book.total)} hadith</p>
      </header>
      <input
        className="hd-search"
        type="search"
        placeholder="Search chapters, e.g. prayer, fasting"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search chapters"
      />
      <ol className="hd-chapters">
        {list.map(([id, name, first, last]) => (
          <li key={id}>
            <Link to={`/hadith/${book.id}/${id}`} className="hd-chapter">
              <span className="hd-chapter-num">{id}</span>
              <span className="hd-chapter-name">{name}</span>
              <span className="hd-chapter-range muted">{first === last ? `#${first}` : `#${first}–${last}`}</span>
            </Link>
          </li>
        ))}
      </ol>
      {list.length === 0 && <p className="muted">No chapter matches “{q}”.</p>}
    </section>
  );
}

function ChapterView() {
  const { bookId, chapterId } = useParams();
  const book = findBook(bookId);
  const idx = book ? book.chapters.findIndex((c) => String(c[0]) === chapterId) : -1;
  const chapter = idx >= 0 ? book.chapters[idx] : null;
  const [state, setState] = useState({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    if (!chapter) return;
    let alive = true;
    setState({ status: "loading" });
    setShown(PAGE);
    loadChapter(book.id, chapter[0])
      .then((hadiths) => alive && setState({ status: "ok", hadiths }))
      .catch(() => alive && setState({ status: "error" }));
    if (!window.location.hash) window.scrollTo(0, 0);
    return () => { alive = false; };
  }, [book, chapter, attempt]);

  // Opened from the Bookmarks Vault: show that hadith and scroll to it.
  const { hash } = useLocation();
  useEffect(() => {
    if (state.status !== "ok" || !hash) return;
    const num = hash.slice(1).split("-").pop();
    const i = state.hadiths.findIndex((h) => String(h.number) === num);
    if (i >= shown) setShown(i + 1);
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); }
    }, 150);
    return () => clearTimeout(t);
  }, [state, hash]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!chapter) return <Missing />;
  const prev = book.chapters[idx - 1];
  const next = book.chapters[idx + 1];

  return (
    <section className="hd">
      <Crumbs items={[{ label: book.name, to: `/hadith/${book.id}` }, { label: `Book ${chapter[0]}` }]} />
      <header className="hd-head">
        <p className="hd-kicker">{book.name} · Book {chapter[0]}</p>
        <h1 className="hd-chapter-title">{chapter[1]}</h1>
      </header>

      {state.status === "loading" && (
        <div className="hd-loading" role="status">
          <span className="hd-spinner" aria-hidden="true" /> Loading hadith…
        </div>
      )}

      {state.status === "error" && (
        <div className="card hd-error" role="alert">
          <h2>Couldn’t load this chapter</h2>
          <p className="muted">Please check your internet connection and try again.</p>
          <button className="btn btn-primary" onClick={() => setAttempt((a) => a + 1)}>Try again</button>
        </div>
      )}

      {state.status === "ok" && (
        <>
          <GuideLink />
          <div className="hd-list">
            {state.hadiths.slice(0, shown).map((h) => (
              <HadithCard key={h.number} book={book} hadith={h} />
            ))}
          </div>
          {state.hadiths.length > shown && (
            <button className="btn btn-ghost" onClick={() => setShown((n) => n + PAGE)}>
              Show more ({fmt(state.hadiths.length - shown)} left)
            </button>
          )}
          {state.hadiths.length === 0 && <p className="muted">This chapter has no hadith text in our source.</p>}
        </>
      )}

      <nav className="hd-pager">
        {prev ? <Link className="btn btn-ghost" to={`/hadith/${book.id}/${prev[0]}`}>← Book {prev[0]}</Link> : <span />}
        {next ? <Link className="btn btn-ghost" to={`/hadith/${book.id}/${next[0]}`}>Book {next[0]} →</Link> : <span />}
      </nav>
      <p className="hd-source muted">
        Text from the open <a href="https://github.com/fawazahmed0/hadith-api" target="_blank" rel="noreferrer">hadith-api</a> project.
        Hadith numbers follow that source.
      </p>
    </section>
  );
}

function HadithCard({ book, hadith }) {
  const g = gradeFor(book.id, hadith);
  const [open, setOpen] = useState(false);
  const id = `${book.id}-${hadith.number}`;
  return (
    <article id={id} className={`card hd-card hd-${g.level}`}>
      <div className="hd-card-top">
        <span className="hd-num">{book.name} {hadith.number}</span>
        <span className="hd-top-right">
        <HeartButton kind="hadith" refId={`${book.id}:${hadith.number}`} label={`${book.name} ${hadith.number}`} link={`${window.location.pathname}#${id}`} />
        <span className={`hd-badge hd-badge-${g.level}`} title={g.by}>
          {g.level === "weak" && <span aria-hidden="true">⚠ </span>}
          {g.label}
        </span>
        </span>
      </div>

      {g.level === "weak" && (
        <p className="hd-warn">This hadith is graded weak or worse. It should not be relied on as a saying of the Prophet ﷺ.</p>
      )}

      {hadith.arabic && <p className="arabic hd-ar" lang="ar">{hadith.arabic}</p>}
      {hadith.english && <p className="hd-en">{hadith.english}</p>}

      <div className="hd-card-foot">
        <span className="muted">Grade: {g.by}</span>
        {g.all.length > 1 && (
          <button className="hd-more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? "Hide" : "See"} all {g.all.length} scholars’ grades
          </button>
        )}
      </div>
      {g.differ && !open && <p className="hd-differ">Scholars differ on this hadith’s grade.</p>}
      {open && (
        <ul className="hd-grades">
          {g.all.map((x) => (
            <li key={x.name}>
              <span>{x.name}</span>
              <span className={`hd-badge hd-badge-sm hd-badge-${gradeFor(book.id, { grades: [x] }).level}`}>{x.grade}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function GuideLink() {
  return (
    <p className="hd-guide-link">
      <Link to="/hadith/guide">What do Sahih, Hasan and Da’if mean?</Link>
    </p>
  );
}

function GradingGuide() {
  const rows = [
    ["strong", "Sahih", "Authentic. Reported by trustworthy people with a solid, unbroken chain back to the Prophet ﷺ."],
    ["strong", "Hasan", "Good. Also accepted and acted upon, though one narrator is slightly less precise than in a Sahih hadith."],
    ["weak", "Da’if", "Weak. Something is wrong with the chain or a narrator, so we can’t be sure the Prophet ﷺ said it."],
    ["weak", "Mawdu’", "Fabricated. A made-up saying falsely attributed to the Prophet ﷺ. Never share it as his words."],
  ];
  return (
    <section className="hd">
      <Crumbs items={[{ label: "What the grades mean" }]} />
      <header className="hd-head">
        <h1>What the grades mean</h1>
        <p className="lead">Scholars of hadith check who passed each saying on, and how. The grade tells you how sure we can be that it really came from the Prophet ﷺ.</p>
      </header>
      <div className="hd-list">
        {rows.map(([level, name, text]) => (
          <div key={name} className={`card hd-card hd-${level}`}>
            <span className={`hd-badge hd-badge-${level}`}>{name}</span>
            <p className="hd-en">{text}</p>
          </div>
        ))}
      </div>
      <div className="card hd-note">
        <p>
          <strong>Other words you may see:</strong> “Isnaad” means the chain of narrators, so “Isnaad Sahih” means the chain is sound.
          “Lighairihi” means it is strengthened by other similar reports. “Munkar” and “Shadh” mean it contradicts stronger reports (treated as weak).
          “Mauquf” and “Maqtu” mean the words are from a Companion or a later scholar, not the Prophet ﷺ.
        </p>
        <p>
          Every hadith in Sahih al-Bukhari and Sahih Muslim is accepted as authentic by the scholars. For the other four books, we show the grade
          of Shaykh al-Albani first when it is available, and you can open every scholar’s grade on each card.
        </p>
        <p className="muted">This is a simple guide, not a ruling. For religious questions, please ask a qualified scholar.</p>
      </div>
      <Link to="/hadith" className="btn btn-ghost">← Back to the books</Link>
    </section>
  );
}

function Missing() {
  return (
    <section className="hd">
      <h1>Not found</h1>
      <p className="muted">We couldn’t find that book or chapter.</p>
      <Link to="/hadith" className="btn btn-ghost">← Back to the books</Link>
    </section>
  );
}
