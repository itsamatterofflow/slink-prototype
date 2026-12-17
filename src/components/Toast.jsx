// Not in Figma — small confirmation toast (e.g. "Link copied"). Always-mounted polite live
// region; the message hides itself after `duration` ms. Props: message, onDone, duration=3000.
import { useEffect } from 'react';
import Icon from './Icon.jsx';
import './Toast.css';

export default function Toast({ message, onDone, duration = 3000 }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, [message, onDone, duration]);
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {message && (
        <p key={message} className="toast">
          <Icon name="circle check" size={20} />
          {message}
        </p>
      )}
    </div>
  );
}
