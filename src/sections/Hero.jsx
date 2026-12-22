import { Link } from 'react-router-dom';
import image from '../assets/images/hero-dinner.webp';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <img className="cover hero__image" src={image} fetchPriority="high" alt="Distinguished business leaders gathered around a candlelit private dining table at The Founders Club" />
      <div className="hero__shade" />
      <div className="container hero__body">
        <div className="hero__text">
          <span className="eyebrow">Where Leaders Connect. Opportunities Begin.</span>
          <h1 className="display-xl">Great Businesses Begin With Great Connections.</h1>
          <p className="lead muted">
            An exclusive circle of founders, CEOs and business leaders coming together to build relationships, exchange ideas and unlock opportunities that go beyond business.
          </p>
          <div className="actions">
            <Link to="/#membership" className="btn btn--primary btn--large">Explore Membership</Link>
            <Link to="/#philosophy" className="btn btn--outline btn--large">Discover The Club</Link>
          </div>
        </div>
      </div>
      <Link to="/#philosophy" className="hero__scroll" aria-label="Scroll to Our Philosophy">
        <span>Scroll</span>
        <i />
      </Link>
    </section>
  );
}
