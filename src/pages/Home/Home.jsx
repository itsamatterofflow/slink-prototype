// Figma: "home v2a" (13:215) — landing page. Sections top to bottom. No props.
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import SiteNav from './SiteNav.jsx';
import Hero from './Hero.jsx';
import HowTo from './HowTo.jsx';
import OwnWords from './OwnWords.jsx';
import Subslinks from './Subslinks.jsx';
import Pricing from './Pricing.jsx';
import Faq from './Faq.jsx';
import SiteFooter from './SiteFooter.jsx';
import './Home.css';

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    document.title = 'Slink — smarter links everyone will remember';
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <div className="home">
      <SiteNav />
      <main id="main">
        <Hero />
        <HowTo />
        <OwnWords />
        <Subslinks />
        <Pricing />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}
