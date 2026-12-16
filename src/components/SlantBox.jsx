// Figma: box / slant (0:1904) — purple skewed box used for the "How to Slink" steps.
// Props: tilt (deg), children.
import './SlantBox.css';

export default function SlantBox({ tilt = 0, className = '', children }) {
  return (
    <div className={`slantbox ${className}`} style={tilt ? { rotate: `${tilt}deg` } : undefined}>
      {children}
    </div>
  );
}
