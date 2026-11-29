import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="fallback card">
      <div className="fallback-icon" aria-hidden="true">🧭</div>
      <h1>Page not found</h1>
      <p>We couldn’t find that page.</p>
      <Link to="/" className="btn btn-primary">Back to DeenHub</Link>
    </div>
  );
}
