import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Info, Mail } from 'lucide-react';
import Field from '../components/Field.jsx';
import { circles } from '../data/circles.js';
import { submitApplication } from '../services/api.js';
import { validateApplication } from '../utils/validation.js';

const SECTORS = ['Private Equity & Venture Capital', 'Technology & Enterprise Software', 'Luxury Hospitality & Real Estate', 'Industrial & Clean Infrastructure', 'Life Sciences & Healthcare', 'Advisory & Professional Services'];
const CAPACITIES = ['Founder / Co-Founder', 'Chief Executive Officer', 'Chairperson / Board Director', 'Managing Partner / Principal'];
const INITIAL = {
  fullName: '', email: '', phone: '', designation: '', company: '', city: '', sector: SECTORS[0],
  linkedin: '', website: '', capacity: CAPACITIES[0], nominator: '', introduction: '', consent: false,
};
const PRIVILEGES = ['Personalized brushed black titanium card', "Private Founders' Dinners & Executive Lunches", 'Full access to the Digital Community'];
const PROTOCOL = [
  ['Credential Check', 'Verification of executive title, organization, and LinkedIn profile.'],
  ['Committee Review', 'Discreet assessment for alignment with club ethos and peer balance.'],
  ['Onboarding & Credential', 'Private portal activation and bespoke metal card issuance.'],
];

function SectionTitle({ numeral, title, children }) {
  return (
    <div className="stack stack--xs">
      <span className="eyebrow">Section {numeral}</span>
      <h2 className="headline-md">{title}</h2>
      {children && <p className="small muted">{children}</p>}
    </div>
  );
}

export default function ApplyPage() {
  const [params, setParams] = useSearchParams();
  const circle = circles.find((item) => item.id === params.get('circle')) ?? circles[1];
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | preview | sent | failed
  const resultRef = useRef(null);
  const complete = status === 'preview' || status === 'sent';

  useEffect(() => {
    if (complete) {
      resultRef.current.scrollIntoView({ block: 'center' });
      resultRef.current.focus({ preventScroll: true });
    }
  }, [complete]);

  function bind(key) {
    return {
      value: values[key],
      error: errors[key],
      onChange: (event) => {
        setValues((current) => ({ ...current, [key]: event.target.value }));
        setErrors(({ [key]: _cleared, ...rest }) => rest);
      },
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateApplication(values);
    setErrors(found);
    const firstInvalid = Object.keys(INITIAL).find((key) => found[key]);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid).focus();
      return;
    }
    setStatus('sending');
    try {
      const { delivered } = await submitApplication({ ...values, circle: circle.name });
      setStatus(delivered ? 'sent' : 'preview');
    } catch {
      setStatus('failed');
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <>
      <section className="page-intro">
        <div className="container page-intro__body">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">The Founders Club</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Membership Application</span>
          </nav>
          <h1 className="display-lg">Apply for Private Membership.</h1>
          <p className="lead muted">Membership is thoughtfully curated for founders, CEOs, chairpersons, and distinguished business leaders. Every application undergoes executive verification and committee review.</p>
        </div>
      </section>

      <section id="application" className="section">
        <div className="container split split--form">
          <div className="split__wide">
            {complete ? (
              <div ref={resultRef} tabIndex={-1} className="card card--accent stack stack--lg" role="status">
                <div className="row row--gap">
                  <Info className="gold" size={36} aria-hidden="true" />
                  <h2 className="headline-lg">{status === 'sent' ? 'Application Sent' : 'Preview Complete — Not Submitted'}</h2>
                </div>
                <p className="muted">
                  {status === 'sent'
                    ? <>Thank you, <span className="ivory">{values.fullName.trim()}</span>. Your application for the <span className="gold">{circle.name}</span> has been sent to the membership committee.</>
                    : <>Thank you, <span className="ivory">{values.fullName.trim()}</span>. Every field for the <span className="gold">{circle.name}</span> passed validation, but online applications are not yet connected. Nothing was sent or stored.</>}
                </p>
                <div className="actions">
                  <Link to="/experiences" className="btn btn--primary btn--large">Explore Curated Experiences</Link>
                  {status === 'preview' && <button type="button" className="btn btn--line btn--large" onClick={() => setStatus('idle')}>Edit Details</button>}
                  <Link to="/" className="btn btn--line btn--large">Return to Club</Link>
                </div>
              </div>
            ) : (
              <form className="card form" onSubmit={handleSubmit} noValidate>
                <fieldset className="form__section">
                  <legend className="sr-only">Membership circle</legend>
                  <SectionTitle numeral="I" title="Select Membership Circle" />
                  <div className="grid grid--circles">
                    {circles.map((item) => (
                      <label key={item.id} className="circle">
                        <input type="radio" name="circle" className="sr-only" checked={item.id === circle.id} onChange={() => setParams({ circle: item.id }, { replace: true, state: { keepScroll: true } })} />
                        <span className="eyebrow">Category {item.numeral}</span>
                        <span className="headline-sm">{item.name}</span>
                        <span className="small muted">{item.short}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="form__section">
                  <SectionTitle numeral="II" title="Applicant Identity" />
                  <div className="form__grid">
                    <Field id="fullName" label="Full Legal Name" placeholder="Alexander Morgan" autoComplete="name" hint="Engraved verbatim on your titanium card" {...bind('fullName')} />
                    <Field id="email" type="email" label="Executive Email" icon={Mail} placeholder="alexander@morgancapital.com" autoComplete="email" hint="Corporate or institutional domain preferred" {...bind('email')} />
                    <Field id="phone" type="tel" label="Phone Number" placeholder="+44 20 7946 0958" autoComplete="tel" {...bind('phone')} />
                    <Field id="designation" label="Current Designation" placeholder="Managing Partner & CEO" autoComplete="organization-title" {...bind('designation')} />
                    <Field id="company" label="Company / Organization" placeholder="Morgan Capital Partners" autoComplete="organization" {...bind('company')} />
                    <Field id="city" label="Primary City / Hub" placeholder="London, United Kingdom" autoComplete="address-level2" {...bind('city')} />
                    <Field id="sector" label="Industry Sector" as="select" {...bind('sector')}>
                      {SECTORS.map((item) => <option key={item}>{item}</option>)}
                    </Field>
                  </div>
                </div>

                <div className="form__section">
                  <SectionTitle numeral="III" title="Executive Verification">
                    Used strictly by our membership committee to verify leadership standing and corporate role.
                  </SectionTitle>
                  <div className="form__grid">
                    <Field id="linkedin" type="url" label="LinkedIn Profile URL" placeholder="https://linkedin.com/in/alexandermorgan" {...bind('linkedin')} />
                    <Field id="website" type="url" label="Company Website" placeholder="https://morgancapital.com" {...bind('website')} />
                    <Field id="capacity" label="Leadership Capacity" as="select" {...bind('capacity')}>
                      {CAPACITIES.map((item) => <option key={item}>{item}</option>)}
                    </Field>
                    <Field id="nominator" label="Nominating Member ID (Optional)" placeholder="FC-000128" mono {...bind('nominator')} />
                  </div>
                  <Field id="introduction" label="Short Introduction" as="textarea" rows={3} maxLength={600} placeholder="Share briefly what you are building and the conversations you value most." hint={`${values.introduction.length} / 600 characters (minimum 20)`} {...bind('introduction')} />
                </div>

                <div className="stack stack--lg">
                  <div className="stack stack--xs">
                    <label className="consent">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={values.consent}
                        aria-invalid={errors.consent ? true : undefined}
                        onChange={(event) => {
                          setValues({ ...values, consent: event.target.checked });
                          setErrors(({ consent: _cleared, ...rest }) => rest);
                        }}
                      />
                      <span className="small muted">I confirm that the executive credentials provided are accurate and consent to discreet verification by THE FOUNDERS CLUB membership committee.</span>
                    </label>
                    {errors.consent && <span className="field__error">{errors.consent}</span>}
                  </div>
                  {errorCount > 0 && <p className="alert" role="alert">Please correct the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`}.</p>}
                  {status === 'failed' && <p className="alert" role="alert">Your application could not be sent. Your details are still here; please try again.</p>}
                  <div className="row row--between row--wrap">
                    <span className="small muted">Subject to verification and committee approval.</span>
                    <button type="submit" className="btn btn--primary btn--large" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending…' : 'Submit Application'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          <aside className="split__narrow stack stack--lg">
            <div className="card stack" aria-live="polite">
              <span className="eyebrow">Selected Category</span>
              <h2 className="headline-md">{circle.name}</h2>
              <p className="small muted">{circle.description}</p>
              <div className="stack stack--xs privileges">
                <span className="eyebrow">Included Privileges</span>
                <ul className="small muted">{PRIVILEGES.map((item) => <li key={item}>• {item}</li>)}</ul>
              </div>
            </div>
            <div className="card card--sunken stack">
              <span className="eyebrow">Verification Protocol</span>
              <ol className="stack">
                {PROTOCOL.map(([title, text], index) => (
                  <li key={title} className="stack stack--xs">
                    <span className="eyebrow ivory">{index + 1}. {title}</span>
                    <span className="small muted">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
