// Dev-only gallery of core components vs Figma "global components" (0:1894). Not shipped.
import { useState } from 'react';
import Button from '../components/Button.jsx';
import TextField from '../components/TextField.jsx';
import Checkbox from '../components/Checkbox.jsx';
import Pill from '../components/Pill.jsx';
import Squiggle from '../components/Squiggle.jsx';
import { GoBackBurst, NumberStar } from '../components/Starburst.jsx';
import SlantBox from '../components/SlantBox.jsx';
import Accordion from '../components/Accordion.jsx';
import Dialog from '../components/Dialog.jsx';
import Logo from '../components/Logo.jsx';
import Icon from '../components/Icon.jsx';
import { iconMap } from '../utils/iconMap.js';

const row = { display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' };

export default function ComponentGallery() {
  const [agree, setAgree] = useState(false);
  const [dlg, setDlg] = useState(false);
  return (
    <main id="main" style={{ padding: 40, display: 'grid', gap: 40, maxWidth: 1100 }}>
      <h1 style={{ fontSize: 'var(--text-h3)', color: 'var(--color-purple-deep)' }}>Components</h1>
      <Logo />
      <section style={row} aria-label="Buttons">
        <Button variant="secondary">Shorten</Button>
        <Button>Shorten</Button>
        <Button variant="tertiary">Shorten</Button>
        <Button disabled>Claim Slink</Button>
        <Button loading>Claim Slink</Button>
        <Button size="sm">Claim your Slink</Button>
      </section>
      <section style={{ display: 'grid', gap: 20, maxWidth: 620 }} aria-label="Fields">
        <TextField
          id="g-kw"
          label="Keyword"
          hideLabel
          prefix="slink.com/"
          placeholder="Enter your keyword"
        />
        <TextField
          id="g-kw2"
          label="Keyword"
          hideLabel
          prefix="slink.com/"
          defaultValue="chocolate"
          error="slink.com/chocolate is taken. Try another keyword."
        />
        <TextField
          id="g-pw"
          label="Create password"
          hideLabel
          type="password"
          placeholder="Create Password"
          hint="Passwords must contain at least 8 characters, one capital, one lowercase, and a special character such as ? ! @ # $ % _ ( ) -"
        />
        <Checkbox id="g-cb" checked={agree} onChange={(e) => setAgree(e.target.checked)}>
          I understand this premium Slink is $999/year
        </Checkbox>
      </section>
      <section style={row} aria-label="Pills">
        <Pill>slink.com/chocolate:sale</Pill>
        <Pill color="sky" tilt={2}>
          slink.com/chocolate:recipes
        </Pill>
        <Pill color="white" tilt={-2}>
          slink.com/chocolate:call
        </Pill>
        <Pill size="sm">Start slinking</Pill>
      </section>
      <section style={{ display: 'grid', gap: 16, maxWidth: 620 }} aria-label="Shapes">
        <Squiggle />
        <Squiggle color="var(--color-purple)" width={227} />
        <div style={row}>
          <GoBackBurst />
          <NumberStar n={1} />
          <NumberStar n={2} size={69} />
          {Object.keys(iconMap).map((n) => (
            <Icon key={n} name={n} />
          ))}
        </div>
        <SlantBox tilt={-2}>
          Turn a long or difficult to remember URL into something like: <b>slink.com/shop</b>
        </SlantBox>
      </section>
      <Accordion
        defaultOpen="a1"
        items={[
          { id: 'a1', question: 'What is a Slink?', answer: 'A word that points to any link.' },
          { id: 'a2', question: 'How long does a free Slink last?', answer: '30 days.' },
        ]}
      />
      <div>
        <Button onClick={() => setDlg(true)}>Open dialog</Button>
        <Dialog open={dlg} onClose={() => setDlg(false)} labelledBy="g-dlg">
          <h2 id="g-dlg">Hey, that’s a Premium Slink!</h2>
          <Button variant="tertiary" onClick={() => setDlg(false)}>
            Go back
          </Button>
        </Dialog>
      </div>
    </main>
  );
}
