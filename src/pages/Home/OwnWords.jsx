// Figma: Group 25 (13:494) heading + video tile; Group 20 (13:499) card + graphic 01 (13:502);
// card 13:537/13:538 + badge "slink me at alex:email" (13:539); Group 27 (13:545) + Group 171 art.
import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import Pill from '../../components/Pill.jsx';
import Dialog from '../../components/Dialog.jsx';
import Button from '../../components/Button.jsx';
import graphic01 from '../../assets/illustrations/graphic-01.svg';
import promoteArt from '../../assets/illustrations/promote.svg';

export default function OwnWords() {
  const [video, setVideo] = useState(false);
  return (
    <section id="why-slink" className="words" aria-labelledby="words-title">
      <div className="words__head">
        <h2 id="words-title" className="section-title">
          Own your words and turn them into <em>Slinks</em>
        </h2>
        <button type="button" className="words__video" onClick={() => setVideo(true)}>
          <span className="visually-hidden">Play the Slink video</span>
          <Icon name="circle filled play" size={48} />
        </button>
      </div>
      <div className="words__grid">
        <article className="card card--a">
          <p>
            Good domain names and social media handles are hard to get, bad ones are hard to brand
          </p>
          <img src={graphic01} alt="" width="212" height="322" className="card__art-a" />
        </article>
        <article className="card card--b">
          <p>Use slinks on any media or even verbally.</p>
          <p>For example, say:</p>
          <Pill tilt={3} className="card__pill">
            “slink me at alex:email”
          </Pill>
        </article>
        <article className="card card--c">
          <p>
            Get and promote the slinks for the words that describe your product or service. No one
            will forget how to reach you!
          </p>
          <img src={promoteArt} alt="" width="591" height="450" className="card__art-c" />
        </article>
      </div>
      <Dialog open={video} onClose={() => setVideo(false)} labelledBy="video-title">
        <h2 id="video-title" className="dialog-title">
          Video coming soon
        </h2>
        <p className="dialog-text">The “How Slink works” video isn’t ready yet (not designed).</p>
        <Button variant="tertiary" onClick={() => setVideo(false)}>
          Close
        </Button>
      </Dialog>
    </section>
  );
}
