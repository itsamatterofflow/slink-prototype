// Figma: Group 17 (13:458) — logo, six nav links ("Section" placeholders → named), LOGIN button.
// Collapses into a menu button under 900px (not in Figma).
import { useState } from 'react';
import { Link } from 'react-router';
import Logo from '../../components/Logo.jsx';
import Button from '../../components/Button.jsx';

const navLinks = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#why-slink', label: 'Why Slink' },
  { href: '#subslinks', label: 'Subslinks' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <Logo />
      <button
        type="button"
        className="nav__menu"
        aria-expanded={open}
        aria-controls="site-links"
        onClick={() => setOpen(!open)}
      >
        <span className="visually-hidden">Menu</span>
        <span className="nav__burger" aria-hidden="true" />
      </button>
      <nav id="site-links" aria-label="Main" className={`nav__links ${open ? 'is-open' : ''}`}>
        <ul>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button as={Link} to="/login" size="sm">
          Login
        </Button>
      </nav>
    </header>
  );
}
