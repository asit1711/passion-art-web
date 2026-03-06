import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <section className="container section-pad">
    <div className="page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="btn-primary">
        Go to Home
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
