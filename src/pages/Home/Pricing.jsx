// Figma: navy section (13:337) — heading 13:343, example box 13:340, price card Group 18 (13:627).
// Price follows the sign-up flow: $99/year (Figma card says $19.99 — deviation, user decision).
import Icon from '../../components/Icon.jsx';
import Button from '../../components/Button.jsx';

const features = ['1 Slink', '+2 Subslinks', '+5 million redirects!'];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing" aria-labelledby="pricing-title">
      <h2 id="pricing-title" className="section-title">
        Slinks and subslinks can redirect to anything that has a URL
      </h2>
      <p className="pricing__example">
        slink.com/<span>shorten-url</span>
      </p>
      <div className="price-card">
        <p className="price-card__price">
          $99 <span>per year</span>
        </p>
        <ul className="price-card__list">
          {features.map((f) => (
            <li key={f}>
              <Icon name="circle check" />
              {f}
            </li>
          ))}
        </ul>
        <p className="price-card__note">
          Additional subslinks can be purchased in packs of 3 for $5.99/yr once you have slinks in
          your account.
        </p>
        <Button as="a" href="#claim" variant="tertiary" size="sm" className="price-card__cta">
          Choose yearly
        </Button>
      </div>
    </section>
  );
}
