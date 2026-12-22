import { Earth, Handshake, Landmark, UsersRound } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';

const ITEMS = [
  [Handshake, 'Strategic Business Partnerships', 'Joint ventures and commercial alliances forged directly between principal decision-makers.'],
  [Landmark, 'Investment & Fundraising Connections', 'Direct introductions between vetted founders, family offices, and institutional capital.'],
  [UsersRound, 'Leadership & Talent Opportunities', 'Board appointments, advisory mandates, and executive leadership referrals.'],
  [Earth, 'Business Collaborations & Expansion', 'Cross-border market entry supported by peers operating in key international hubs.'],
];

export default function Opportunities() {
  return (
    <section id="opportunities" className="section section--raised">
      <div className="container">
        <SectionHeading eyebrow="Opportunities & Collaborations" title="Relationships That Create Opportunities.">
          A trusted environment where conversations can develop into meaningful business relationships.
        </SectionHeading>
        <div className="grid grid--4">
          {ITEMS.map(([Icon, title, text]) => (
            <div key={title} className="card stack">
              <Icon className="gold" size={24} aria-hidden="true" />
              <h3 className="headline-sm">{title}</h3>
              <p className="small muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
