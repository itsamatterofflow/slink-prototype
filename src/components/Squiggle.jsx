// Figma: slinky (3:434) — wavy divider / heading underline. Props: color (CSS color), width, className.
import './Squiggle.css';

export default function Squiggle({ color, width, className = '' }) {
  return <span className={`squiggle ${className}`} style={{ color, width }} aria-hidden="true" />;
}
