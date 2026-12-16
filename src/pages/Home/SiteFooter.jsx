// Figma: Group 22 (13:216) — footer: logo, Contact Us, Terms and Conditions, Privacy Policy.
import { Link } from 'react-router';
import Logo from '../../components/Logo.jsx';

export default function SiteFooter() {
  return (
    <footer id="contact" className="footer">
      <Logo className="footer__logo" />
      <nav aria-label="Footer">
        <ul>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>
            <Link to="/terms">Terms and Conditions</Link>
          </li>
          <li>
            <Link to="/privacy">Privacy Policy</Link>
          </li>
        </ul>
      </nav>
      <p className="footer__copy">© {new Date().getFullYear()} Slink</p>
    </footer>
  );
}
