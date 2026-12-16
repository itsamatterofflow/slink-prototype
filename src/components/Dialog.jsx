// Figma: "create slink 03" (0:494) — "Hey, that's a Premium Slink!" modal pattern.
// Native <dialog> + showModal (focus trap, Esc, inert background). Props: open, onClose,
// labelledBy, children.
import { useEffect, useRef } from 'react';
import './Dialog.css';

export default function Dialog({ open, onClose, labelledBy, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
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
