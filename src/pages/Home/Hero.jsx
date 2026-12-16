// Figma: Group 29 (13:467) hero copy + URL input (13:475) + CLAIM YOUR SLINK (13:476) +
// badge small "START SLINKING" (13:477); art Group 147 (13:350). Submitting opens /create?url=…
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import Pill from '../../components/Pill.jsx';
import { normalizeUrl, validateUrl } from '../../utils/validation.js';
import heroArt from '../../assets/illustrations/hero.svg';

export default function Hero() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const err = validateUrl(url);
    setTouched(true);
    setError(err);
    if (err) return inputRef.current?.focus();
    navigate(`/create?url=${encodeURIComponent(normalizeUrl(url))}`);
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 id="hero-title" className="hero__title">
          Use Smarter Links Everyone Will <em>Remember</em>
        </h1>
        <ul className="hero__questions">
          <li>Can’t get the domain or handle you want?</li>
          <li>Are links in posts not clickable?</li>
          <li>Are your calls to action not memorable?</li>
        </ul>
        <form id="claim" className="hero__card" onSubmit={submit} noValidate>
          <TextField
            ref={inputRef}
            id="hero-url"
            label="The URL you want to Slink"
            hideLabel
            size="sm"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="Enter the URL you want to Slink"
            value={url}
            error={touched ? error : ''}
            onChange={(e) => {
              setUrl(e.target.value);
              if (touched) setError(validateUrl(e.target.value));
            }}
            onBlur={() => {
              if (url) {
                setTouched(true);
                setError(validateUrl(url));
              }
            }}
          />
          <Button type="submit" size="sm" className="hero__cta">
            Claim your Slink
          </Button>
          <Pill
            as="button"
            type="button"
            size="sm"
            tilt={-4}
            className="hero__badge"
            onClick={() => inputRef.current?.focus()}
          >
            Start slinking
          </Pill>
        </form>
      </div>
      <img className="hero__art" src={heroArt} alt="" width="910" height="583" />
    </section>
  );
}
