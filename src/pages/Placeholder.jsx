// Not in Figma — labelled placeholder for undesigned pages (dashboard, login, legal). Props: title, note.
import { Link } from 'react-router';

export default function Placeholder({ title, note = 'Not designed yet' }) {
  return (
    <main id="main" className="placeholder-page">
      <span className="placeholder-tag">{note}</span>
      <h1>{title}</h1>
      <Link to="/">Back to home</Link>
    </main>
  );
}
