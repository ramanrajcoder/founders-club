import { Link } from 'react-router-dom';
import lounge from '../assets/images/lounge.webp';

export default function FinalCta({ onNotice }) {
  const contact = () =>
    onNotice({
      eyebrow: 'Curated Gatherings',
      title: 'Private Concierge Inquiry',
      body: 'A concierge contact channel has not been connected yet, so no enquiry can be sent from this preview. Prospective members can start with an application.',
    });

  return (
    <section id="contact" className="cta">
      <img className="cover cta__image" src={lounge} alt="" loading="lazy" />
      <div className="cta__shade" />
      <div className="container cta__body">
        <span className="eyebrow">A Private Circle of Visionaries</span>
        <h2 className="display-lg">Your Next Meaningful Connection Starts Here.</h2>
        <p className="lead muted">Join a private community of people who think bigger, build better and believe in the power of meaningful relationships.</p>
        <div className="actions actions--center">
          <Link to="/apply" className="btn btn--primary btn--large">Apply for Membership</Link>
          <button type="button" className="btn btn--outline btn--large" onClick={contact}>Get in Touch</button>
        </div>
      </div>
    </section>
  );
}
