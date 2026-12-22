import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { experiences } from '../data/experiences.js';

export default function Experiences() {
  return (
    <section id="experiences" className="section section--raised">
      <div className="container">
        <SectionHeading
          eyebrow="Exclusive Experiences"
          title="The Table Is Where It Begins."
          aside={
            <Link to="/experiences" className="text-link text-link--underlined">
              Explore Our Experiences <ArrowRight size={18} aria-hidden="true" />
            </Link>
          }
        >
          A carefully curated collection of experiences designed to bring exceptional people together.
        </SectionHeading>
        <div className="grid grid--2">
          {experiences.map((item) => (
            <Link key={item.id} to={`/experiences?format=${item.id}`} className="card card--flush card--link event">
              <div className="event__media">
                <img className="cover" src={item.image} alt={item.alt} loading="lazy" width="1200" height="896" />
              </div>
              <div className="event__body">
                <div className="stack stack--sm">
                  <div className="row row--between">
                    <h3 className="headline-md">{item.title}</h3>
                    <ArrowUpRight className="gold" size={20} aria-hidden="true" />
                  </div>
                  <p className="muted">{item.summary}</p>
                </div>
                <span className="eyebrow">{item.tag}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
