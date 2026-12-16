// Figma: 05a (empty, FINISH SIGN UP disabled) 0:185 · 05b (filled) 6:887.
// Props: headingRef, onDone({ firstName, lastName }) — async; button shows loading meanwhile.
import { useState } from 'react';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import { validateName, validatePassword } from '../../utils/validation.js';

const HINT =
  'Passwords must contain at least 8 characters, one capital, one lowercase, and a special character such as ? ! @ # $ % _ ( ) -';

export default function AccountStep({ headingRef, onDone }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', password: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validators = {
    firstName: (v) => validateName(v, 'first'),
    lastName: (v) => validateName(v, 'last'),
    password: validatePassword,
  };
  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: validators[k](e.target.value) }));
  };
  const blur = (k) => () => form[k] && setErrors((er) => ({ ...er, [k]: validators[k](form[k]) }));

  const submit = async (e) => {
    e.preventDefault();
    const next = Object.fromEntries(
      Object.keys(validators).map((k) => [k, validators[k](form[k])]),
    );
    setErrors(next);
    const first = Object.keys(next).find((k) => next[k]);
    if (first) return document.getElementById(first)?.focus();
    setSaving(true);
    await onDone({ firstName: form.firstName.trim(), lastName: form.lastName.trim() });
  };

  const complete = form.firstName.trim() && form.lastName.trim() && form.password;

  return (
    <form onSubmit={submit} noValidate className="step">
      <h1 ref={headingRef} tabIndex={-1} className="step__title">
        Finish creating your free account.
      </h1>
      <div className="step__row">
        <TextField
          id="firstName"
          label="First name"
          hideLabel
          placeholder="First Name"
          autoComplete="given-name"
          value={form.firstName}
          error={errors.firstName}
          onChange={set('firstName')}
          onBlur={blur('firstName')}
        />
        <TextField
          id="lastName"
          label="Last name"
          hideLabel
          placeholder="Last Name"
          autoComplete="family-name"
          value={form.lastName}
          error={errors.lastName}
          onChange={set('lastName')}
          onBlur={blur('lastName')}
        />
      </div>
      <TextField
        id="password"
        label="Create password"
        hideLabel
        type="password"
        placeholder="Create Password"
        autoComplete="new-password"
        value={form.password}
        error={errors.password}
        hint={HINT}
        onChange={set('password')}
        onBlur={blur('password')}
      />
      <div className="step__actions">
        <Button
          type="submit"
          disabled={!complete}
          loading={saving}
          loadingLabel="Creating account…"
        >
          Finish sign up
        </Button>
      </div>
    </form>
  );
}
