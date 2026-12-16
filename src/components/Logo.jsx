// Figma: "~Slink." wordmark (text 157:300). Props: as (Link), to, className.
import { Link } from 'react-router';
import './Logo.css';

export default function Logo({ to = '/', className = '' }) {
  return (
    <Link to={to} className={`logo ${className}`} aria-label="Slink home">
      ~Slink.
    </Link>
  );
}
