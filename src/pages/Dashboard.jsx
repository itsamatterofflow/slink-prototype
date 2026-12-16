// Not in Figma — dashboard placeholder until it is designed. Lists the Slinks saved in this
// browser so the end of the create flow has somewhere real to land. No props.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Logo from '../components/Logo.jsx';
import Button from '../components/Button.jsx';
import { load } from '../utils/storage.js';
import './Dashboard.css';

const fmt = (t) =>
  new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
const planLabel = { free: 'Free · 30 days', standard: '$99/year', premium: 'Premium · $999/year' };

export default function Dashboard() {
  const [data, setData] = useState(load);
  useEffect(() => {
    document.title = 'Dashboard — Slink';
    const refresh = () => setData(load());
    window.addEventListener('slink:storage', refresh);
    return () => window.removeEventListener('slink:storage', refresh);
  }, []);
  const { account, slinks } = data;
  return (
    <div className="dash">
      <header className="dash__head">
        <Logo />
        <span className="placeholder-tag">Dashboard — not designed yet</span>
      </header>
      <main id="main" className="dash__main">
        <h1>{account ? `Hi ${account.firstName}, here are your Slinks` : 'Your Slinks'}</h1>
        {slinks.length === 0 ? (
          <div className="dash__empty">
            <p>You don’t have any Slinks yet.</p>
            <Button as={Link} to="/#claim">
              Claim your Slink
            </Button>
          </div>
        ) : (
          <ul className="dash__list">
            {slinks.map((s) => (
              <li key={s.keyword} className="dash__item">
                <p className="dash__slink">
                  slink.com/<span>{s.keyword}</span>
                </p>
                <p className="dash__target">→ {s.target}</p>
                <p className="dash__meta">
                  {planLabel[s.plan] || s.plan} · {s.plan === 'free' ? 'Expires' : 'Renews'}{' '}
                  {fmt(s.expiresAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
        {slinks.length > 0 && (
          <Button as={Link} to="/#claim" variant="tertiary" size="sm">
            Claim another Slink
          </Button>
        )}
      </main>
    </div>
  );
}
