// Figma: 01a (empty, disabled) 0:691 · 01b (typed) 0:599 · 01c (CHECKING…) 0:507 ·
// 02a (taken + info icon, TRY AGAIN) 5:766 · 02b (new keyword) 0:76 · 03 premium dialog 0:494.
// Props: headingRef, initial, onDone(keyword, plan).
import { useRef, useState } from 'react';
import Button from '../../components/Button.jsx';
import TextField from '../../components/TextField.jsx';
import PremiumDialog from './PremiumDialog.jsx';
import { checkKeyword, normalizeKeyword, validateKeyword } from '../../utils/slinks.js';

export default function KeywordStep({ headingRef, initial = '', onDone }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const [taken, setTaken] = useState(''); // last keyword found taken
  const [premium, setPremium] = useState(''); // keyword awaiting premium agreement
  const inputRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    const err = validateKeyword(value);
    setError(err);
    if (err) return inputRef.current?.focus();
    const k = normalizeKeyword(value);
    setChecking(true);
    const result = await checkKeyword(k);
    setChecking(false);
    if (result === 'taken') {
      setTaken(k);
      inputRef.current?.focus();
      inputRef.current?.select();
    } else if (result === 'premium') setPremium(k);
    else onDone(k, 'free');
  };

  const showTakenIcon = taken && normalizeKeyword(value) === taken;

  return (
    <form onSubmit={submit} noValidate className="step">
      <h1 ref={headingRef} tabIndex={-1} className="step__title" aria-live="polite">
        {taken ? (
          <>
            slink.com/<span className="accent-deep">{taken}</span> is taken. Try another keyword.
          </>
        ) : (
          <>
            What word would you like to use for your <span className="accent">Slink</span>?
          </>
        )}
      </h1>
      <TextField
        ref={inputRef}
        id="keyword"
        label="Your Slink keyword"
        hideLabel
        prefix="slink.com/"
        placeholder="Enter your keyword"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        value={value}
        error={error}
        flagged={Boolean(showTakenIcon)}
        onChange={(e) => {
          setValue(e.target.value);
          if (error) setError(validateKeyword(e.target.value));
        }}
        onBlur={() => value && setError(validateKeyword(value))}
      />
      <div className="step__actions">
        <Button type="submit" disabled={!value.trim()} loading={checking}>
          {taken ? 'Try again' : 'Claim Slink'}
        </Button>
      </div>
      <PremiumDialog
        keyword={premium}
        returnFocusRef={inputRef}
        onBack={() => setPremium('')}
        onContinue={() => onDone(premium, 'premium')}
      />
    </form>
  );
}
