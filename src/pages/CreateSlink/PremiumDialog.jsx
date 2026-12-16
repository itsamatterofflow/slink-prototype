// Figma: "create slink 03" (0:494) — "Hey, that's a Premium Slink!" + checkbox + GO BACK / CONTINUE.
// Props: keyword (open when set), onBack, onContinue, returnFocusRef.
import { useState } from 'react';
import Dialog from '../../components/Dialog.jsx';
import Button from '../../components/Button.jsx';
import Checkbox from '../../components/Checkbox.jsx';
import { PRICES } from '../../utils/slinks.js';

export default function PremiumDialog({ keyword, onBack, onContinue, returnFocusRef }) {
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const close = () => {
    setAgree(false);
    setError('');
    onBack();
  };
  return (
    <Dialog
      open={Boolean(keyword)}
      onClose={close}
      labelledBy="premium-title"
      returnFocusRef={returnFocusRef}
    >
      <div className="premium">
        <h2 id="premium-title" className="premium__title">
          Hey, that’s a Premium <span className="accent">Slink</span>!
        </h2>
        <p className="premium__text">
          Short and unique Slinks come with premium prices. These are ${PRICES.premium}/year. If you
          agree to these terms, click the checkbox below. Otherwise, go back and choose a longer
          address at the standard ${PRICES.standard}/year price.
        </p>
        <Checkbox
          id="premium-agree"
          checked={agree}
          onChange={(e) => {
            setAgree(e.target.checked);
            setError('');
          }}
        >
          I understand this premium Slink is ${PRICES.premium}/year
        </Checkbox>
        {error && (
          <p className="premium__error" role="alert">
            {error}
          </p>
        )}
        <div className="premium__actions">
          <Button variant="tertiary" onClick={close}>
            Go back
          </Button>
          <Button
            onClick={() => {
              if (!agree) return setError('Tick the box to agree to the premium price.');
              setAgree(false);
              onContinue();
            }}
          >
            Continue
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
