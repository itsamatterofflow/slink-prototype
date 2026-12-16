// Not in Figma — floating "Demo" panel to switch seeded states (prototype only). No props.
import { useState } from 'react';
import { states } from '../seed/index.js';
import { reset, save } from '../utils/storage.js';
import './DemoPanel.css';

export default function DemoPanel() {
  const [open, setOpen] = useState(false);
  return (
    <aside className="demo-panel" aria-label="Demo controls">
      <button
        type="button"
        className="demo-panel__toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Demo
      </button>
      {open && (
        <div className="demo-panel__body">
          {Object.entries(states).map(([id, s]) => (
            <button key={id} type="button" onClick={() => save(s.build())}>
              {s.label}
            </button>
          ))}
          <button type="button" onClick={reset}>
            Reset demo
          </button>
          <p className="demo-panel__tip">
            Try keywords: <b>chocolate</b> (taken) · <b>shop</b> (premium) · <b>chocolate-bar</b>{' '}
            (available)
          </p>
        </div>
      )}
    </aside>
  );
}
