// Figma: "Go back" starburst (Group 5 0:744, Star 0:745) and numbered stars (Group 6/7 0:726/0:721).
// GoBackBurst props: onClick | as+to, children='Go back'. NumberStar props: n, size.
import './Starburst.css';

export function GoBackBurst({ as: Tag = 'button', children = 'Go back', className = '', ...rest }) {
  return (
    <Tag
      className={`goback ${className}`}
      {...(Tag === 'button' ? { type: 'button' } : {})}
      {...rest}
    >
      <span>{children}</span>
    </Tag>
  );
}

export function NumberStar({ n, size = 53, className = '' }) {
  return (
    <span
      className={`numstar ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {n}
    </span>
  );
}
