// The dark banner at the top of each main page, so every tab feels like one app.
export default function PageHero({ kicker, title, arabic, children, aside }) {
  return (
    <header className="ph anim-up">
      <div className="ph-bg" aria-hidden="true">
        {arabic && <span className="arabic ph-watermark" lang="ar">{arabic}</span>}
      </div>
      <div className="ph-main">
        {kicker && <p className="ph-kicker">{kicker}</p>}
        <h1>{title}</h1>
        {arabic && <p className="arabic ph-ar" lang="ar">{arabic}</p>}
        {children && <div className="ph-text">{children}</div>}
      </div>
      {aside && <div className="ph-aside">{aside}</div>}
    </header>
  );
}
