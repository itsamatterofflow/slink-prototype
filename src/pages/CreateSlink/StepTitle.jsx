// Step heading that takes focus when it appears, so screen-reader and keyboard users land on the
// new step (runs after the step's enter animation mounts it). Props: children.
import { useEffect, useRef } from 'react';

export default function StepTitle({ children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <h1 ref={ref} tabIndex={-1} className="step__title" {...rest}>
      {children}
    </h1>
  );
}
