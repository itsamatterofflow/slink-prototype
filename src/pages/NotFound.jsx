// Not in Figma — 404. No props.
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main id="main" className="placeholder-page">
      <h1>This Slink doesn’t exist (yet)</h1>
      <p>The page you’re looking for isn’t here.</p>
      <Link to="/">Back to home</Link>
    </main>
  );
}
