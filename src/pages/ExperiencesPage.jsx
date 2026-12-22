import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Field from '../components/Field.jsx';
import { experiences, salons } from '../data/experiences.js';
import { requestSeat } from '../services/api.js';
import { isEmail } from '../utils/validation.js';

const EMPTY = { salon: salons[0], member: '', notes: '' };

function ReservationForm({ experience }) {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | preview | sent | failed

  const bind = (key) => ({
    value: values[key],
    onChange: (event) => setValues({ ...values, [key]: event.target.value }),
  });

  async function handleSubmit(event) {
    event.preventDefault();
    const member = values.member.trim();
    if (!/^FC-\d{6}$/i.test(member) && !isEmail(member)) {
      setError('Enter a member ID (FC-000000) or a valid email.');
      document.getElementById('booking-member').focus();
      return;
    }
    setError('');
    setStatus('sending');
    try {
      const { delivered } = await requestSeat({ ...values, experience: experience.id });
      setStatus(delivered ? 'sent' : 'preview');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'preview' || status === 'sent') {
    return (
      <div className="stack" role="status">
        <span className="eyebrow">{status === 'sent' ? 'Request Sent' : 'Preview Only — Nothing Was Sent'}</span>
        <p className="small muted">
          {status === 'sent' ? 'Your seat request has been sent' : 'Your details are valid, but the booking service is not yet connected, so no seat has been requested'} for <span className="ivory">{experience.title}</span>, {values.salon}.
        </p>
        <button type="button" className="btn btn--line" onClick={() => setStatus('idle')}>Modify Request</button>
      </div>
    );
  }

  return (
    <form className="stack" onSubmit={handleSubmit} noValidate>
      <Field id="booking-salon" label="Select Upcoming Salon" as="select" {...bind('salon')}>
        {salons.map((salon) => <option key={salon}>{salon}</option>)}
      </Field>
      <Field id="booking-member" label="Member ID or Executive Email" placeholder="FC-000128" mono error={error} {...bind('member')} />
      <Field id="booking-notes" label="Seating & Dietary Notes" as="textarea" rows={2} placeholder="Optional preferences for our private concierge." {...bind('notes')} />
      {status === 'failed' && <p className="alert" role="alert">Your request could not be sent. Please try again.</p>}
      <button type="submit" className="btn btn--primary btn--large" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request Seat Reservation'}
      </button>
    </form>
  );
}

export default function ExperiencesPage() {
  const [params, setParams] = useSearchParams();
  const selected = experiences.find((item) => item.id === params.get('format')) ?? experiences[0];
  const select = (id) => setParams({ format: id }, { replace: true, state: { keepScroll: true } });

  return (
    <>
      <section className="page-intro page-intro--image">
        <img className="cover" src={experiences[0].image} alt="" />
        <div className="container page-intro__body">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">The Founders Club</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Experiences &amp; Booking</span>
          </nav>
          <h1 className="display-lg">The Table Is Where It Begins.</h1>
          <p className="lead muted">Explore our curated gathering formats and request private seat reservations across international club salons.</p>
          <div className="actions actions--tight" role="group" aria-label="Choose an experience">
            {experiences.map((item) => (
              <button key={item.id} type="button" className="chip" aria-pressed={item.id === selected.id} onClick={() => select(item.id)}>{item.title}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split__wide stack stack--xl">
            <div className="detail__media"><img className="cover" src={selected.image} alt={selected.alt} /></div>
            <div className="stack">
              <span className="eyebrow">{selected.tag}</span>
              <h2 className="headline-lg">{selected.title}</h2>
              <p className="lead muted">{selected.summary} {selected.detail}</p>
            </div>
            <dl className="specs">
              {[['Format', selected.format], ['Attire', selected.attire], ['Protocol', selected.protocol]].map(([term, value]) => (
                <div key={term}><dt className="eyebrow">{term}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            {selected.flow && (
              <div className="stack">
                <h3 className="headline-sm">Curated Gathering Flow</h3>
                <div className="grid grid--flow">
                  {selected.flow.map(([time, title, text]) => (
                    <div key={time} className="panel stack stack--xs">
                      <span className="mono gold">{time}</span>
                      <span className="title-md">{title}</span>
                      <span className="small muted">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <aside className="split__narrow">
            <div className="card stack stack--lg">
              <div className="stack stack--xs card__divider">
                <span className="eyebrow">Private Reservation</span>
                <h2 className="headline-md">Request a Seat</h2>
                <p className="small muted">Conceptual booking preview for verified club members.</p>
              </div>
              <ReservationForm key={selected.id} experience={selected} />
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--raised section--compact">
        <div className="container stack stack--xl">
          <div className="stack stack--xs">
            <span className="eyebrow">Signature Formats</span>
            <h2 className="headline-lg">All Curated Experiences</h2>
          </div>
          <div className="grid grid--4">
            {experiences.map((item) => (
              <Link key={item.id} to={`/experiences?format=${item.id}`} className="card card--link format">
                <span className="stack stack--xs">
                  <span className="eyebrow">{item.short.label}</span>
                  <span className="headline-sm">{item.title}</span>
                  <span className="small muted">{item.short.text}</span>
                </span>
                <span className="eyebrow">View &amp; Reserve →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
