// Figma: accordion (3:435) — style=closed 0:1916, style=open 0:1912. Used in the landing FAQ.
// Props: items [{ id, question, answer }], defaultOpen (id). One item open at a time.
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Icon from './Icon.jsx';
import './Accordion.css';

export default function Accordion({ items, defaultOpen = null }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  return (
    <div className="accordion">
      {items.map(({ id, question, answer }) => {
        const isOpen = open === id;
        return (
          <div key={id} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q`}
                className="accordion__q"
                aria-expanded={isOpen}
                aria-controls={`${id}-a`}
                onClick={() => setOpen(isOpen ? null : id)}
              >
                <span>{question}</span>
                <Icon name="circle filled chevron lg" size={40} className="accordion__chev" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a`}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  className="accordion__a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={
                    reduce ? { duration: 0 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  <div className="accordion__body">{answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
