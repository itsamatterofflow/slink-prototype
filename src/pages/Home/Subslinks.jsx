// Figma: "Get the most out of your Slink" (13:478, 13:479) + badge large pills (13:540–13:544).
import Pill from '../../components/Pill.jsx';

const pills = [
  { text: 'slink.com/chocolate:sale', color: 'yellow', tilt: -3 },
  { text: 'slink.com/chocolate:recipes', color: 'sky', tilt: 2 },
  { text: 'slink.com/chocolate:promo', color: 'yellow', tilt: -3 },
  { text: 'slink.com/chocolate:call', color: 'white', tilt: -3 },
  { text: 'slink.com/chocolate:store', color: 'sky', tilt: 3 },
];

export default function Subslinks() {
  return (
    <section id="subslinks" className="subs" aria-labelledby="subs-title">
      <div className="subs__copy">
        <h2 id="subs-title" className="section-title">
          Get the most out of your <em>Slink</em>
        </h2>
        <p>
          Create any number of subslinks from your slink. Each subslink can point to a different
          URL.
        </p>
      </div>
      <ul className="subs__pills" aria-label="Subslink examples">
        {pills.map((p, i) => (
          <li key={p.text} className={`subs__pill subs__pill--${i + 1}`}>
            <Pill color={p.color} tilt={p.tilt}>
              {p.text}
            </Pill>
          </li>
        ))}
      </ul>
    </section>
  );
}
