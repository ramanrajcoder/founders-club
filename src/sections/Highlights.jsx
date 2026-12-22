import elena from '../assets/images/portrait-elena.webp';
import alexander from '../assets/images/portrait-alexander.webp';

const SPOTLIGHTS = [
  { image: elena, label: 'Featured Founder (Example)', name: 'Elena Vance', text: 'Leadership Insight: Scaling cross-border industrial logistics with founder-led governance.' },
  { image: alexander, label: 'Member Spotlight (Example)', name: 'Alexander Morgan', text: 'Business Milestone: Structuring long-horizon private capital partnerships across Europe.' },
];

const EDITORIAL = [
  ['Leadership Insights', 'Member-authored essays on governance, capital allocation, and international expansion.'],
  ['Business Milestones', 'Discreetly shared acquisitions, market entries, and strategic milestones within the circle.'],
  ['Club Event Highlights', 'Curated photographic dispatches from private salons, roundtables, and the Annual Gala.'],
];

export default function Highlights() {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-head__text">
            <span className="eyebrow">Community Highlights • Conceptual Preview</span>
            <h2 className="display-lg">A Community Built Around Ambition.</h2>
          </div>
          <p className="small muted highlights__note">Illustrative member spotlights and editorial formats representing the club’s curated community experience.</p>
        </div>
        <div className="grid grid--highlights">
          {SPOTLIGHTS.map((person) => (
            <article key={person.name} className="card card--flush">
              <div className="portrait">
                <img className="cover" src={person.image} alt={`Illustrative portrait for the fictional member ${person.name}`} loading="lazy" width="896" height="1200" />
              </div>
              <div className="stack stack--xs portrait__text">
                <span className="eyebrow">{person.label}</span>
                <h3 className="headline-sm">{person.name}</h3>
                <p className="small muted">{person.text}</p>
              </div>
            </article>
          ))}
          <div className="card editorial stack stack--lg">
            <span className="eyebrow">Editorial Highlights (Conceptual)</span>
            {EDITORIAL.map(([title, text]) => (
              <div key={title} className="editorial__item stack stack--xs">
                <h3 className="title-md">{title}</h3>
                <p className="small muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
