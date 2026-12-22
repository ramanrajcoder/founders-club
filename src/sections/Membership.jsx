import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { circles } from '../data/circles.js';

export default function Membership() {
  return (
    <section id="membership" className="section">
      <div className="container">
        <SectionHeading eyebrow="Membership" title="An Exclusive Circle. Carefully Curated.">
          Membership is designed for individuals who value meaningful relationships, shared ambition and access to an exceptional business community.
        </SectionHeading>
        <div className="grid grid--3">
          {circles.map((circle) => (
            <article key={circle.id} className={`card tier${circle.featured ? ' tier--featured' : ''}`}>
              <div className="stack">
                <header className="stack stack--xs">
                  <span className="eyebrow">Category {circle.numeral}</span>
                  <h3 className="headline-md upper">{circle.name}</h3>
                </header>
                <p className="muted">{circle.description}</p>
              </div>
              <footer className="tier__footer">
                <Link to={`/apply?circle=${circle.id}`} className="text-link" aria-label={`Apply for Membership: ${circle.name}`}>
                  Apply for Membership <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </footer>
            </article>
          ))}
        </div>
        <p className="small muted notice">Discreet Notice: All membership applications are subject to credential verification and committee approval.</p>
      </div>
    </section>
  );
}
