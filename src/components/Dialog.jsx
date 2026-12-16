// Figma: "create slink 03" (0:494) — "Hey, that's a Premium Slink!" modal pattern.
// Native <dialog> + showModal (focus trap, Esc, inert background). Props: open, onClose,
// labelledBy, returnFocusRef (element to focus after closing; default: the opener), children.
import { useEffect, useRef } from 'react';
import './Dialog.css';

export default function Dialog({ open, onClose, labelledBy, returnFocusRef, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) {
      d.close();
      returnFocusRef?.current?.focus();
    }
  }, [open, returnFocusRef]);
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
    >
      {children}
    </dialog>
  );
}
