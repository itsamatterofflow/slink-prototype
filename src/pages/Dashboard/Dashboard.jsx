// Not in Figma — the dashboard isn't designed yet, so it is built from the site's own patterns:
// landing nav + white cards + pills, "How to Slink" squiggle heading, yellow pricing card (banner),
// create-flow dialog. See IMPLEMENTATION_PLAN.md §5. No props.
// Data: localStorage via utils/storage.js; click numbers are fake (utils/stats.js).
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Logo from '../../components/Logo.jsx';
import Button from '../../components/Button.jsx';
import Squiggle from '../../components/Squiggle.jsx';
import Toast from '../../components/Toast.jsx';
import { delay, load } from '../../utils/storage.js';
import { DAY, PRICES, daysLeft, isExpired, slinkUrl, updateSlink } from '../../utils/slinks.js';
import { totalClicks } from '../../utils/stats.js';
import SlinkCard from './SlinkCard.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';
import './Dashboard.css';

const initials = (a) => `${a.firstName?.[0] || ''}${a.lastName?.[0] || ''}`.toUpperCase();

export default function Dashboard() {
  const [data, setData] = useState(load);
  const [now, setNow] = useState(() => Date.now());
  const [toast, setToast] = useState('');
  const [confirm, setConfirm] = useState(null); // { type: 'upgrade' | 'delete', keyword }
  const returnRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    document.title = 'Dashboard — Slink';
    headingRef.current?.focus();
    const refresh = () => {
      setData(load());
      setNow(Date.now());
    };
    window.addEventListener('slink:storage', refresh);
    return () => window.removeEventListener('slink:storage', refresh);
  }, []);

  const clearToast = useCallback(() => setToast(''), []);
  const { account, slinks } = data;
  const sorted = [...slinks].sort((a, b) => b.createdAt - a.createdAt);
  const clicks = slinks.reduce((sum, s) => sum + totalClicks(s, 30, now), 0);
  const subCount = slinks.reduce((sum, s) => sum + (s.subslinks?.length || 0), 0);
  const active = slinks.filter((s) => !isExpired(s, now)).length;
  const attention = slinks
    .filter((s) => s.plan === 'free')
    .sort((a, b) => a.expiresAt - b.expiresAt)[0];

  const ask = (type, keyword, opener) => {
    returnRef.current = opener;
    setConfirm({ type, keyword });
  };

  const onConfirm = async () => {
    const { type, keyword } = confirm;
    await delay(700);
    if (type === 'upgrade') {
      updateSlink(keyword, (s) => ({ ...s, plan: 'standard', expiresAt: Date.now() + 365 * DAY }));
      setToast(`${slinkUrl(keyword)} is yours for the next year`);
    } else {
      returnRef.current = headingRef.current; // the card (and its button) is gone
      updateSlink(keyword, () => null);
      setToast(`Deleted ${slinkUrl(keyword)}`);
    }
    setConfirm(null);
  };

  return (
    <div className="dash">
      <header className="dash__nav">
        <Logo />
        <div className="dash__nav-end">
          <Button as={Link} to="/new-slink" size="sm">
            Claim a new Slink
          </Button>
          {account && (
            <p className="dash__account">
              <span className="dash__avatar" aria-hidden="true">
                {initials(account)}
              </span>
              <span className="dash__account-text">
                <span className="dash__account-name">
                  {account.firstName} {account.lastName}
                </span>
                <span className="dash__account-email">{account.email}</span>
              </span>
            </p>
          )}
        </div>
      </header>

      <main id="main" className="dash__main">
        <section className="dash__hero" aria-labelledby="dash-title">
          <h1 id="dash-title" ref={headingRef} tabIndex={-1} className="dash__title">
            {account ? `Hi ${account.firstName}, here are your ` : 'Your '}
            <span className="dash__word">
              Slinks
              <Squiggle color="var(--color-purple-deep)" />
            </span>
          </h1>
          {slinks.length > 0 && (
            <dl className="dash__stats">
              <div className="dash__stat dash__stat--sky">
                <dt>Active Slinks</dt>
                <dd>{active}</dd>
              </div>
              <div className="dash__stat dash__stat--yellow">
                <dt>Clicks, last 30 days</dt>
                <dd>{clicks.toLocaleString()}</dd>
              </div>
              <div className="dash__stat dash__stat--pink">
                <dt>Subslinks</dt>
                <dd>{subCount}</dd>
              </div>
            </dl>
          )}
        </section>

        {attention && (
          <aside className="dash__banner" aria-label="Free Slink">
            <p>
              {isExpired(attention, now) ? (
                <>
                  <b>{slinkUrl(attention.keyword)}</b> has expired and stopped redirecting. Renew it
                  for ${PRICES.standard}/year before someone else claims it.
                </>
              ) : (
                <>
                  Your free Slink <b>{slinkUrl(attention.keyword)}</b> expires in{' '}
                  {daysLeft(attention, now)} {daysLeft(attention, now) === 1 ? 'day' : 'days'}. Keep
                  it for ${PRICES.standard}/year.
                </>
              )}
            </p>
            <Button
              variant="tertiary"
              size="sm"
              onClick={(e) => ask('upgrade', attention.keyword, e.currentTarget)}
            >
              {isExpired(attention, now) ? 'Renew' : 'Keep it'}
            </Button>
          </aside>
        )}

        {slinks.length === 0 ? (
          <div className="dash__empty">
            <h2>You don’t have any Slinks yet.</h2>
            <p>Paste a long link, pick a word, and share it everywhere.</p>
            <Button as={Link} to="/new-slink">
              Claim your Slink
            </Button>
          </div>
        ) : (
          <section aria-label="Your Slinks">
            <ul className="dash__list">
              {sorted.map((s) => (
                <li key={s.keyword}>
                  <SlinkCard
                    slink={s}
                    now={now}
                    notify={setToast}
                    onUpgrade={(el) => ask('upgrade', s.keyword, el)}
                    onDelete={(el) => ask('delete', s.keyword, el)}
                  />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <ConfirmDialog
        confirm={confirm}
        onCancel={() => setConfirm(null)}
        onConfirm={onConfirm}
        returnFocusRef={returnRef}
      />
      <Toast message={toast} onDone={clearToast} />
    </div>
  );
}
