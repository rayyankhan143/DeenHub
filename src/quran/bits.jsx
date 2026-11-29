// Small shared pieces for the Quran tab: icons and the "couldn't load" card.
const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const SearchIcon = (p) => (
  <svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
);
// The Kaaba, for Surahs revealed in Makkah
export const MakkahIcon = (p) => (
  <svg {...base} width={14} height={14} {...p}><path d="M4 7.5 12 4l8 3.5v10L12 21l-8-3.5Z" /><path d="M4 7.5 12 11l8-3.5M12 11v10" /><path d="M4 10.5 12 14l8-3.5" /></svg>
);
// A dome, for Surahs revealed in Madinah
export const MadinahIcon = (p) => (
  <svg {...base} width={14} height={14} {...p}><path d="M5 20v-6a7 7 0 0 1 14 0v6Z" /><path d="M12 7V3.5M3 20h18" /></svg>
);
export const PlayIcon = (p) => (
  <svg {...base} {...p}><path d="M7 4.5v15l12.5-7.5Z" fill="currentColor" /></svg>
);
export const PauseIcon = (p) => (
  <svg {...base} {...p}><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></svg>
);
export const Back10Icon = (p) => (
  <svg {...base} {...p}><path d="M4 12a8 8 0 1 0 2.5-5.8" /><path d="M4 3v4h4" /><text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor" stroke="none">10</text></svg>
);
export const Fwd10Icon = (p) => (
  <svg {...base} {...p}><path d="M20 12a8 8 0 1 1-2.5-5.8" /><path d="M20 3v4h-4" /><text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor" stroke="none">10</text></svg>
);
export const CloseIcon = (p) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const ChevronLeft = (p) => (
  <svg {...base} {...p}><path d="m15 5-7 7 7 7" /></svg>
);
export const ChevronRight = (p) => (
  <svg {...base} {...p}><path d="m9 5 7 7-7 7" /></svg>
);
export const LinkIcon = (p) => (
  <svg {...base} width={15} height={15} {...p}><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" /></svg>
);

export function ErrorCard({ what, onRetry }) {
  return (
    <div className="card q-error" role="alert">
      <p><strong>We couldn’t load {what}.</strong></p>
      <p className="muted">Please check your internet connection. The Quran text comes from Quran.com, which may be busy for a moment.</p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>Try again</button>
    </div>
  );
}
