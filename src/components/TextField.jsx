// Figma: input (3:486) — placeholder 0:1963, focused 0:1966. Error state (info icon) from
// create slink 02a 5:766; password eye from 05a 0:185.
// Props: id, label, hideLabel, prefix (e.g. "slink.com/"), hint, error, flagged (info icon
// without an error message, e.g. keyword taken), type, size='md'|'sm',
// ...input props. Error and hint are linked with aria-describedby.
import { forwardRef, useState } from 'react';
import Icon from './Icon.jsx';
import './TextField.css';

const TextField = forwardRef(function TextField(
  {
    id,
    label,
    hideLabel = false,
    prefix,
    hint,
    error,
    flagged = false,
    type = 'text',
    size = 'md',
    className = '',
    ...rest
  },
  ref,
) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const describedBy =
    [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`field field--${size} ${error ? 'field--error' : ''} ${className}`}>
      <label htmlFor={id} className={hideLabel ? 'visually-hidden' : 'field__label'}>
        {label}
      </label>
      <div className="field__row">
        {prefix && (
          <span className="field__prefix" aria-hidden="true">
            {prefix}
          </span>
        )}
        <div className="field__control">
          <input
            ref={ref}
            id={id}
            type={isPassword && show ? 'text' : type}
            className="field__input"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            {...rest}
          />
          {isPassword && (
            <button
              type="button"
              className="field__adornment field__toggle"
              aria-label={show ? 'Hide password' : 'Show password'}
              aria-pressed={show}
              onClick={() => setShow((s) => !s)}
            >
              <Icon name="eye outline" />
            </button>
          )}
          {!isPassword && (error || flagged) && (
            <span className="field__adornment">
              <Icon name="info outline" />
            </span>
          )}
        </div>
      </div>
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
    </div>
  );
});

export default TextField;
