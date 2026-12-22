import { Link } from 'react-router-dom';

const NAVIGATION = [
  ['About the Club', '/#philosophy'],
  ['Experiences', '/#experiences'],
  ['Membership', '/#membership'],
  ['Digital Community', '/#community'],
  ['Contact', '/#contact'],
];

const PENDING = ['Instagram', 'LinkedIn', 'Privacy Policy', 'Terms & Conditions'];

function Signature() {
  return (
    <>
      <span className="headline-sm">THE FOUNDERS CLUB</span>
      <p className="small gold">Where Leaders Connect. Opportunities Begin.</p>
    </>
  );
}

export default function Footer({ full, onLogin, onNotice }) {
  const copyright = <p className="small muted">© {new Date().getFullYear()} THE FOUNDERS CLUB. All Rights Reserved.</p>;

  if (!full) {
    return (
      <footer className="footer">
        <div className="container footer__compact">
          <div><Signature /></div>
          {copyright}
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__columns">
          <div className="footer__about">
            <Signature />
            <p className="small muted">Connecting the People Who Build the Future. Beyond Business. Beyond Boundaries.</p>
          </div>
          <div className="footer__group">
            <span className="eyebrow">Navigation</span>
            <nav className="footer__nav" aria-label="Footer">
              {NAVIGATION.map(([label, to]) => (
                <Link key={label} to={to} className="footer__link">{label}</Link>
              ))}
              <button type="button" className="footer__link" onClick={onLogin}>Member Login</button>
            </nav>
          </div>
          <div className="footer__group">
            <span className="eyebrow">Connect &amp; Legal</span>
            {PENDING.map((label) => (
              <button
                key={label}
                type="button"
                className="footer__link"
                onClick={() => onNotice({ eyebrow: 'Coming Soon', title: label, body: `The club's ${label} page has not been published yet.` })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="footer__legal">
          {copyright}
          <span className="eyebrow eyebrow--muted">By Invitation &amp; Approval</span>
        </div>
      </div>
    </footer>
  );
}
