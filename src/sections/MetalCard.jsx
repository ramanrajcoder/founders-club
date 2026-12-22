import { useState } from 'react';
import { BadgeCheck, IdCard, Nfc, Package } from 'lucide-react';
import detail from '../assets/images/card-detail.webp';

const FEATURES = [
  [BadgeCheck, 'Brushed black titanium with champagne gold engraving'],
  [IdCard, 'Personalized member name, designation & unique ID'],
  [Nfc, 'Integrated NFC & encrypted QR verification'],
  [Package, 'Delivered in a bespoke presentation case'],
];

// Decorative specimen, not a scannable code: [x, y, width, height]
const QR_BLOCKS = [[10,10,6,6],[48,10,6,6],[10,48,6,6],[28,8,6,6],[28,20,6,12],[8,28,12,6],[28,38,8,8],[42,30,10,6],[46,42,14,6],[42,54,12,6]];

function CardFront() {
  return (
    <div className="metal-card">
      <div className="metal-card__row metal-card__row--top">
        <div className="stack stack--xs">
          <span className="metal-card__title">THE FOUNDERS CLUB</span>
          <span className="eyebrow eyebrow--muted">Executive Member</span>
        </div>
        <Nfc className="gold" size={26} aria-label="NFC enabled" />
      </div>
      <div className="metal-card__row metal-card__row--bottom">
        <div className="stack stack--xs">
          <span className="eyebrow eyebrow--muted">Member</span>
          <span className="metal-card__name">Alexander Morgan</span>
        </div>
        <span className="mono gold">ID: FC-000128</span>
      </div>
    </div>
  );
}

function CardBack() {
  return (
    <div className="metal-card metal-card--back">
      <div className="metal-card__row metal-card__row--top">
        <span className="eyebrow eyebrow--muted">Encrypted Digital Verification</span>
        <span className="mono gold">FC-000128</span>
      </div>
      <div className="metal-card__row metal-card__row--middle">
        <div className="stack stack--xs">
          <span className="metal-card__title">THE FOUNDERS CLUB</span>
          <p className="small muted">Tap via NFC or scan to verify active membership standing at private salons.</p>
        </div>
        <svg className="metal-card__qr" viewBox="0 0 64 64" role="img" aria-label="Illustrative QR code">
          {[[4,4],[42,4],[4,42]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="18" height="18" fill="none" stroke="currentColor" strokeWidth="4" />
          ))}
          {QR_BLOCKS.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill="currentColor" />)}
        </svg>
      </div>
    </div>
  );
}

export default function MetalCard() {
  const [side, setSide] = useState('front');

  return (
    <section id="metal-card" className="section section--raised">
      <div className="container split split--center">
        <div className="split__narrow stack stack--lg">
          <div className="stack">
            <span className="eyebrow">Physical Credential</span>
            <h2 className="display-lg">Membership That You Can Hold.</h2>
            <p className="muted">
              Every member receives a personalized premium metal membership card representing their association with The Founders Club. The card is more than an identity credential. It is a symbol of belonging to an exclusive circle of business leaders.
            </p>
          </div>
          <ul className="features">
            {FEATURES.map(([Icon, text]) => (
              <li key={text}><Icon size={18} aria-hidden="true" />{text}</li>
            ))}
          </ul>
        </div>

        <div className="split__wide stack stack--lg">
          <div className="specimen">
            <div className="row row--between">
              <span className="eyebrow">Credential Specimen</span>
              <div className="row">
                {[['front', 'Front'], ['back', 'Back & QR']].map(([id, label]) => (
                  <button key={id} type="button" className="toggle" aria-pressed={side === id} onClick={() => setSide(id)}>{label}</button>
                ))}
              </div>
            </div>
            {side === 'front' ? <CardFront /> : <CardBack />}
          </div>
          <div className="craft">
            <img src={detail} alt="Close-up of the brushed black titanium membership card with champagne gold bevel" loading="lazy" width="1376" height="768" />
            <div className="stack stack--xs craft__text">
              <span className="eyebrow">Craft &amp; Finish</span>
              <p className="small muted">Precision-milled brushed black titanium with laser-engraved champagne gold detailing and discreet NFC inlay.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
