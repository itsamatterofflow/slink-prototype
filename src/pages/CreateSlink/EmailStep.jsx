// Figma: 04a (empty, CONTINUE disabled) 0:387 · 04b (filled) 0:280.
// Premium wording is not in Figma (written to match). Props: plan, initial, onDone(email).
import { useState } from 'react';
import StepTitle from './StepTitle.jsx';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import { validateEmail } from '../../utils/validation.js';
import { FREE_DAYS, PRICES } from '../../utils/slinks.js';

export default function EmailStep({ plan, initial = '', onDone }) {
  const [email, setEmail] = useState(initial);
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    setError(err);
    if (!err) onDone(email.trim());
  };
  return (
    <form onSubmit={submit} noValidate className="step">
      <StepTitle>
        {plan === 'premium' ? (
          <>
            Your premium <span className="accent">Slink</span> is ${PRICES.premium}/year. Enter your
            email and we’ll send your receipt and remind you before it renews.
          </>
        ) : (
          <>
            Free <span className="accent">Slinks</span> are only active for {FREE_DAYS} days. Enter
            your email and we’ll notify you when it’s time to log in and renew again. Don’t worry
            it’s completely free.
          </>
        )}
      </StepTitle>
      <TextField
        id="email"
        label="Email address"
        hideLabel
        type="email"
        autoComplete="email"
        placeholder="Enter email address"
        value={email}
        error={error}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError(validateEmail(e.target.value));
        }}
        onBlur={() => email && setError(validateEmail(email))}
      />
      <div className="step__actions">
        <Button type="submit" disabled={!email.trim()}>
          Continue
        </Button>
      </div>
    </form>
  );
}
