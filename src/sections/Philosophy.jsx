import { Globe, Handshake, Wine } from 'lucide-react';

const PILLARS = [
  { icon: Handshake, numeral: 'I', title: 'Meaningful Connections', text: 'Build relationships with verified business leaders, entrepreneurs and decision-makers.' },
  { icon: Wine, numeral: 'II', title: 'Exclusive Experiences', text: 'Participate in private dinners, executive lunches and curated leadership gatherings.' },
  { icon: Globe, numeral: 'III', title: 'Endless Possibilities', text: 'Discover collaborations, partnerships, investment opportunities and new perspectives.' },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="section">
      <div className="container">
        <div className="split philosophy__intro">
          <div className="split__narrow stack">
            <span className="eyebrow">Our Philosophy</span>
            <h2 className="display-lg">Not Another Networking Club. A Different Way to Connect.</h2>
          </div>
          <div className="split__wide stack philosophy__copy">
            <p className="lead">The Founders Club brings together individuals who share a common ambition to build, lead and create meaningful impact.</p>
            <p className="muted">
              We believe the most valuable opportunities often begin with a conversation, a shared table or an introduction to the right person. Through carefully curated experiences and a private digital ecosystem, we make meaningful business relationships possible.
            </p>
          </div>
        </div>
        <div className="grid grid--3">
          {PILLARS.map(({ icon: Icon, numeral, title, text }) => (
            <article key={title} className="card stack">
              <header className="row row--between">
                <span className="eyebrow">Pillar {numeral}</span>
                <Icon className="gold" size={22} aria-hidden="true" />
              </header>
              <h3 className="headline-sm">{title}</h3>
              <p className="muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
