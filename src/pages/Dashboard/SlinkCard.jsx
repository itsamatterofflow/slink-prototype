// Not in Figma — one Slink on the dashboard: address, destination, plan, fake click stats,
// actions (copy, edit destination, upgrade/renew, delete) and its subslinks.
// Props: slink, now, notify(message), onUpgrade(openerEl), onDelete(openerEl).
import { useEffect, useRef, useState } from 'react';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import { PRICES, daysLeft, isExpired, slinkUrl, updateSlink } from '../../utils/slinks.js';
import { normalizeUrl, validateUrl } from '../../utils/validation.js';
import { dailyClicks, totalClicks } from '../../utils/stats.js';
import { copyLink } from '../../utils/clipboard.js';
import Subslinks from './Subslinks.jsx';

const fmt = (t) =>
  new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function status(s, now) {
  if (isExpired(s, now)) return { label: 'Expired', tone: 'expired' };
  if (s.plan === 'free') {
    const d = daysLeft(s, now);
    return { label: `Free · ${d} ${d === 1 ? 'day' : 'days'} left`, tone: 'free' };
  }
  if (s.plan === 'premium') return { label: `Premium · $${PRICES.premium}/yr`, tone: 'premium' };
  return { label: `$${PRICES.standard}/yr`, tone: 'standard' };
}

export default function SlinkCard({ slink: s, now, notify, onUpgrade, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(s.target);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const editRef = useRef(null);
  const id = `slink-${s.keyword}`;
  const st = status(s, now);
  const expired = isExpired(s, now);
  const days = dailyClicks(s, 14, now);
  const max = Math.max(...days, 1);
  const total = totalClicks(s, 30, now);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const closeEdit = () => {
    setEditing(false);
    setError('');
    setValue(s.target);
    requestAnimationFrame(() => editRef.current?.focus());
  };

  const saveEdit = (e) => {
    e.preventDefault();
    const err = validateUrl(value);
    if (err) return (setError(err), inputRef.current?.focus());
    const target = normalizeUrl(value);
    updateSlink(s.keyword, (x) => ({ ...x, target }));
    notify(`${slinkUrl(s.keyword)} now points to the new link`);
    setEditing(false);
    requestAnimationFrame(() => editRef.current?.focus());
  };

  return (
    <article className={`card ${expired ? 'card--expired' : ''}`} aria-labelledby={id}>
      <div className="card__top">
        <h2 id={id} className="card__slink">
          slink.com/<span>{s.keyword}</span>
        </h2>
        <span className={`card__badge card__badge--${st.tone}`}>{st.label}</span>
      </div>

      {editing ? (
        <form className="card__edit" onSubmit={saveEdit} noValidate>
          <TextField
            ref={inputRef}
            id={`${id}-target`}
            label={`New destination for ${slinkUrl(s.keyword)}`}
            size="sm"
            type="url"
            inputMode="url"
            value={value}
            error={error}
            onChange={(e) => {
              setValue(e.target.value);
              setError('');
            }}
            onBlur={() => value !== s.target && setError(validateUrl(value))}
            onKeyDown={(e) => e.key === 'Escape' && closeEdit()}
          />
          <div className="card__row">
            <Button type="submit" size="sm">
              Save
            </Button>
            <Button variant="tertiary" size="sm" onClick={closeEdit}>
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <p className="card__target">
          <span aria-hidden="true">→ </span>
          <span className="visually-hidden">Points to </span>
          <a href={s.target} target="_blank" rel="noreferrer">
            {s.target}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
      )}

      <div className="card__stats">
        <p className="card__clicks">
          <b>{total.toLocaleString()}</b> {total === 1 ? 'click' : 'clicks'}
          <span> in the last 30 days</span>
        </p>
        <div className="spark" aria-hidden="true" title="Clicks per day, last 14 days">
          {days.map((d, i) => (
            <span key={i} style={{ height: `${Math.max(6, (d / max) * 100)}%` }} data-zero={!d} />
          ))}
        </div>
      </div>
      {total === 0 && !expired && (
        <p className="card__note">No clicks yet — share your Slink anywhere you’d share a link.</p>
      )}

      <p className="card__meta">
        Created {fmt(s.createdAt)} ·{' '}
        {expired ? 'Expired' : s.plan === 'free' ? 'Expires' : 'Renews'} {fmt(s.expiresAt)}
      </p>

      <div className="card__row card__actions">
        <Button size="sm" onClick={() => copyLink(slinkUrl(s.keyword), notify)}>
          Copy link<span className="visually-hidden"> {slinkUrl(s.keyword)}</span>
        </Button>
        <Button
          ref={editRef}
          variant="tertiary"
          size="sm"
          aria-expanded={editing}
          onClick={() => (editing ? closeEdit() : setEditing(true))}
        >
          Edit destination<span className="visually-hidden"> of {slinkUrl(s.keyword)}</span>
        </Button>
        {s.plan === 'free' && (
          <Button variant="secondary" size="sm" onClick={(e) => onUpgrade(e.currentTarget)}>
            {expired ? 'Renew' : 'Keep it'} · ${PRICES.standard}/yr
            <span className="visually-hidden"> for {slinkUrl(s.keyword)}</span>
          </Button>
        )}
        <button type="button" className="card__delete" onClick={(e) => onDelete(e.currentTarget)}>
          Delete<span className="visually-hidden"> {slinkUrl(s.keyword)}</span>
        </button>
      </div>

      <Subslinks slink={s} notify={notify} />
    </article>
  );
}
