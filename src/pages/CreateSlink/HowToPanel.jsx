// Figma: Group 175 (7:1583) — left white panel: logo, "How to Slink" + squiggle, steps 1–2
// (box/slant instances 0:725, 0:719 with stars 0:726, 0:721 and arrow 0:720), decorations
// Group 20 (7:1373, top) and Group 2 (7:1362, bottom). Decorative except the copy.
import Logo from '../../components/Logo.jsx';
import Squiggle from '../../components/Squiggle.jsx';
import SlantBox from '../../components/SlantBox.jsx';
import { NumberStar } from '../../components/Starburst.jsx';
import decoTop from '../../assets/illustrations/flow-deco-top.svg';
import decoBottom from '../../assets/illustrations/flow-deco-bottom.svg';
import arrow from '../../assets/shapes/arrow-curve.svg';

export default function HowToPanel() {
  return (
    <aside className="howpanel" aria-labelledby="howpanel-title">
      <Logo className="howpanel__logo" />
      <img src={decoTop} alt="" className="howpanel__deco howpanel__deco--top" />
      <div className="howpanel__body">
        <h2 id="howpanel-title" className="howpanel__title">
          How to{' '}
          <span className="howpanel__slink">
            Slink
            <Squiggle color="var(--color-purple-deep)" className="howpanel__squiggle" />
          </span>
        </h2>
        <ol className="howpanel__steps">
          <li className="howpanel__step howpanel__step--1">
            <SlantBox tilt={-3}>
              Turn a long or difficult to remember URL into something like: <b>slink.com/shop</b>
            </SlantBox>
            <NumberStar n={1} size={53} className="howpanel__star" />
          </li>
          <li className="howpanel__step howpanel__step--2">
            <SlantBox>Sign in to receive notifications to renew your Slink.</SlantBox>
            <NumberStar n={2} size={60} className="howpanel__star howpanel__star--2" />
            <img src={arrow} alt="" className="howpanel__arrow" />
          </li>
        </ol>
      </div>
      <img src={decoBottom} alt="" className="howpanel__deco howpanel__deco--bottom" />
    </aside>
  );
}
