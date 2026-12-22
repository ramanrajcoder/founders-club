export default function SectionHeading({ eyebrow, title, children, aside }) {
  return (
    <div className="section-head">
      <div className="section-head__text">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="display-lg">{title}</h2>
        {children && <p className="muted">{children}</p>}
      </div>
      {aside && <div>{aside}</div>}
    </div>
  );
}
