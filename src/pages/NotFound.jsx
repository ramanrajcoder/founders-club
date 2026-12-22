import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section page-intro">
      <div className="container page-intro__body">
        <h1 className="display-lg">This page is not available.</h1>
        <Link to="/" className="btn btn--primary">Return to Club</Link>
      </div>
    </section>
  );
}
