// Figma: Component 1 (5:763) — circle check 0:1945 / circle blank 5:717; used in "create slink 03".
// Props: id, checked, onChange, children (label).
import Icon from './Icon.jsx';
import './Checkbox.css';

export default function Checkbox({ id, checked, onChange, children }) {
  return (
    <label className="checkbox" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        className="visually-hidden"
        checked={checked}
        onChange={onChange}
      />
      <Icon name={checked ? 'circle check' : 'circle blank'} className="checkbox__icon" />
      <span>{children}</span>
    </label>
  );
}
