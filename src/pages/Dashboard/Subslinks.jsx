// Not in Figma — subslinks under one Slink (slink.com/keyword:word → its own URL), as described
// in the landing "Get the most out of your Slink" section (13:478). Two included per Slink;
// more come in packs of 3 for $5.99/year (landing price card). Props: slink, notify(message).
import { useEffect, useRef, useState } from 'react';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import {
  SUBSLINK_PACK,
  normalizeKeyword,
  slinkUrl,
  subslinkLimit,
  updateSlink,
  validateSubslink,
} from '../../utils/slinks.js';
import { normalizeUrl, validateUrl } from '../../utils/validation.js';
import { copyLink } from '../../utils/clipboard.js';

export default function Subslinks({ slink: s, notify }) {
  const subs = s.subslinks || [];
  const limit = subslinkLimit(s);
  const full = subs.length >= limit;
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const addRef = useRef(null);
  const headingRef = useRef(null);
  const base = `sub-${s.keyword}`;

  useEffect(() => {
    if (adding) nameRef.current?.focus();
  }, [adding]);

  const close = () => {
    setAdding(false);
    setName('');
    setUrl('');
    setErrors({});
    requestAnimationFrame(() => addRef.current?.focus());
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = { name: validateSubslink(name, s), url: validateUrl(url) };
    setErrors(errs);
    if (errs.name || errs.url) return;
    const n = normalizeKeyword(name);
    updateSlink(s.keyword, (x) => ({
      ...x,
      subslinks: [
        ...(x.subslinks || []),
        { name: n, target: normalizeUrl(url), createdAt: Date.now() },
      ],
    }));
    notify(`Added ${slinkUrl(s.keyword, n)}`);
    close();
  };

  const remove = (n) => {
    updateSlink(s.keyword, (x) => ({ ...x, subslinks: x.subslinks.filter((y) => y.name !== n) }));
    notify(`Removed ${slinkUrl(s.keyword, n)}`);
    headingRef.current?.focus();
  };

  const addPack = () => {
    updateSlink(s.keyword, (x) => ({ ...x, subPacks: (x.subPacks || 0) + 1 }));
    notify(`${SUBSLINK_PACK.size} more subslinks added (demo — no charge)`);
  };

  return (
    <section className="subs-list" aria-labelledby={`${base}-title`}>
      <div className="subs-list__head">
        <h3 id={`${base}-title`} ref={headingRef} tabIndex={-1}>
          Subslinks
        </h3>
        <p className="subs-list__count">
          {subs.length} of {limit} used
        </p>
      </div>

      {subs.length > 0 && (
        <ul className="subs-list__items">
          {subs.map((x) => (
            <li key={x.name} className="sub">
              <p className="sub__name">
                <span className="sub__sparkle" aria-hidden="true" />
                {slinkUrl(s.keyword, x.name)}
              </p>
              <p className="sub__target">
                <span aria-hidden="true">→ </span>
                <span className="visually-hidden">points to </span>
                {x.target}
              </p>
              <div className="sub__actions">
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => copyLink(slinkUrl(s.keyword, x.name), notify)}
                >
                  Copy<span className="visually-hidden"> {slinkUrl(s.keyword, x.name)}</span>
                </button>
                <button type="button" className="text-btn" onClick={() => remove(x.name)}>
                  Remove<span className="visually-hidden"> {slinkUrl(s.keyword, x.name)}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {adding ? (
        <form className="subs-list__form" onSubmit={submit} noValidate>
          <TextField
            ref={nameRef}
            id={`${base}-name`}
            label="Subslink word"
            size="sm"
            placeholder="sale"
            value={name}
            hint={`Your subslink: ${slinkUrl(s.keyword, normalizeKeyword(name) || 'word')}`}
            error={errors.name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((x) => ({ ...x, name: '' }));
            }}
            onBlur={() => name && setErrors((x) => ({ ...x, name: validateSubslink(name, s) }))}
            onKeyDown={(e) => e.key === 'Escape' && close()}
          />
          <TextField
            id={`${base}-url`}
            label="Where should it go?"
            size="sm"
            type="url"
            inputMode="url"
            placeholder="yoursite.com/sale"
            value={url}
            error={errors.url}
            onChange={(e) => {
              setUrl(e.target.value);
              setErrors((x) => ({ ...x, url: '' }));
            }}
            onBlur={() => url && setErrors((x) => ({ ...x, url: validateUrl(url) }))}
            onKeyDown={(e) => e.key === 'Escape' && close()}
          />
          <div className="card__row">
            <Button type="submit" size="sm">
              Add subslink
            </Button>
            <Button variant="tertiary" size="sm" onClick={close}>
              Cancel
            </Button>
          </div>
        </form>
      ) : full ? (
        <p className="subs-list__full">
          You’ve used all {limit} subslinks.{' '}
          <button type="button" className="text-btn" onClick={addPack}>
            Add {SUBSLINK_PACK.size} more for ${SUBSLINK_PACK.price}/year
            <span className="visually-hidden"> to {slinkUrl(s.keyword)}</span>
          </button>
        </p>
      ) : (
        <Button ref={addRef} variant="tertiary" size="sm" onClick={() => setAdding(true)}>
          + Add subslink<span className="visually-hidden"> to {slinkUrl(s.keyword)}</span>
        </Button>
      )}
    </section>
  );
}
