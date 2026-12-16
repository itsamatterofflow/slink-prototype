// Figma: badge large (3:485) — tertiary 0:1925 (yellow), primary 0:1920 (sky), secondary 0:1907
// (white); badge small 0:1933. Sparkles = "Fill 1" vector. Used for slink.com/… examples.
// Props: color='yellow'|'sky'|'white', size='lg'|'sm', tilt (deg), as, children.
import './Pill.css';

export default function Pill({
  color = 'yellow',
  size = 'lg',
  tilt = 0,
  as: Tag = 'span',
  className = '',
  children,
  ...rest
}) {
  return (
    <Tag
      className={`pill pill--${color} pill--${size} ${className}`}
      style={tilt ? { rotate: `${tilt}deg` } : undefined}
      {...rest}
    >
      <span className="pill__sparkle" aria-hidden="true" />
      <span className="pill__text">{children}</span>
      <span className="pill__sparkle" aria-hidden="true" />
    </Tag>
  );
}
