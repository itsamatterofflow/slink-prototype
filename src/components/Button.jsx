// Figma: button (3:488) — primary 0:1901 (sky), secondary 0:1898 (sky + border),
// tertiary 0:1895 (white + border). Disabled/loading states from create slink 01a/01c.
// Props: variant='primary'|'secondary'|'tertiary', size='md'|'sm', loading, loadingLabel,
// disabled, as (e.g. Link), ...rest.
import './Button.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingLabel = 'Checking…',
  disabled,
  as: Tag = 'button',
  className = '',
  children,
  ...rest
}) {
  const isButton = Tag === 'button';
  return (
    <Tag
      className={`btn btn--${variant} btn--${size} ${className}`}
      {...(isButton ? { type: rest.type || 'button', disabled: disabled || loading } : {})}
      aria-busy={loading || undefined}
      aria-disabled={!isButton && disabled ? true : undefined}
      {...rest}
    >
      {loading ? loadingLabel : children}
    </Tag>
  );
}
