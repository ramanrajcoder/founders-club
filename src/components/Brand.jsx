import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand__mark" aria-hidden="true">FC</span>
      <span className="brand__name">The Founders Club</span>
    </Link>
  );
}
