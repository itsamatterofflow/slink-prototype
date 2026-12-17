// Not in Figma — upgrade / delete confirmation, same layout as the premium dialog
// ("create slink 03", 0:494). Props: confirm ({ type, keyword } or null), onCancel, onConfirm
// (async), returnFocusRef.
import { useState } from 'react';
import Dialog from '../../components/Dialog.jsx';
import Button from '../../components/Button.jsx';
import { PRICES, slinkUrl } from '../../utils/slinks.js';

const copy = {
  upgrade: (k) => ({
    title: (
      <>
        Keep <span className="dash__accent">{slinkUrl(k)}</span>
      </>
    ),
    text: `Your Slink keeps redirecting for a full year, with 2 subslinks included. It’s $${PRICES.standard}/year and renews automatically. (Demo — no payment is taken.)`,
    action: `Pay $${PRICES.standard}/year`,
    busy: 'Upgrading…',
  }),
  delete: (k) => ({
    title: (
      <>
        Delete <span className="dash__accent">{slinkUrl(k)}</span>?
      </>
    ),
    text: 'It stops redirecting right away, its subslinks are deleted too, and the word becomes available for anyone to claim.',
    action: 'Delete Slink',
    busy: 'Deleting…',
  }),
};

export default function ConfirmDialog({ confirm, onCancel, onConfirm, returnFocusRef }) {
  const [busy, setBusy] = useState(false);
  const c = confirm && copy[confirm.type](confirm.keyword);
  return (
    <Dialog
      open={Boolean(confirm)}
      onClose={busy ? undefined : onCancel}
      labelledBy="confirm-title"
      returnFocusRef={returnFocusRef}
    >
      {c && (
        <div className="premium">
          <h2 id="confirm-title" className="premium__title">
            {c.title}
          </h2>
          <p className="premium__text">{c.text}</p>
          <div className="premium__actions">
            <Button variant="tertiary" onClick={onCancel} disabled={busy}>
              Go back
            </Button>
            <Button
              loading={busy}
              loadingLabel={c.busy}
              onClick={async () => {
                setBusy(true);
                await onConfirm();
                setBusy(false);
              }}
            >
              {c.action}
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
