// Not in Figma — first step of the standalone /new-slink page: asks for the link to Slink,
// written to match the keyword step (01a) and the landing hero form (placeholder, validation).
// Props: initial, onDone(normalizedUrl).
import { useState } from 'react';
import StepTitle from './StepTitle.jsx';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import { normalizeUrl, validateUrl } from '../../utils/validation.js';

export default function UrlStep({ initial = '', onDone }) {
  const [url, setUrl] = useState(initial);
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const err = validateUrl(url);
    setError(err);
    if (!err) onDone(normalizeUrl(url));
  };
  return (
    <form onSubmit={submit} noValidate className="step">
      <StepTitle>
        What link would you like to turn into a <span className="accent">Slink</span>?
      </StepTitle>
      <TextField
        id="url"
        label="Your URL"
        hideLabel
        type="url"
        inputMode="url"
        autoComplete="url"
        placeholder="Enter the URL you want to Slink"
        value={url}
        error={error}
        onChange={(e) => {
          setUrl(e.target.value);
          if (error) setError(validateUrl(e.target.value));
        }}
        onBlur={() => url && setError(validateUrl(url))}
      />
      <div className="step__actions">
        <Button type="submit" disabled={!url.trim()}>
          Continue
        </Button>
      </div>
    </form>
  );
}
