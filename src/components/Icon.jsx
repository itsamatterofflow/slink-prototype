// Figma: icons (3:484). Props: name (Figma icon name, see utils/iconMap.js), size=24, className.
// Decorative by default; pass `label` to expose it to screen readers.
import { iconMap } from '../utils/iconMap.js';

export default function Icon({ name, size = 24, label, className = '' }) {
  return (
    <img
      src={iconMap[name]}
      width={size}
      height={size}
      alt={label || ''}
      aria-hidden={label ? undefined : true}
      className={`icon ${className}`}
    />
  );
}
