// Figma: Group 5 (13:222) — accordions 13:332–13:335 + dancers art Group 169 (13:225).
// Only the first answer exists in Figma; the other questions replace "Frequently asked question?".
import Accordion from '../../components/Accordion.jsx';
import dancers from '../../assets/illustrations/faq-dancers.svg';

const faqs = [
  {
    id: 'faq-what',
    question: 'What is a Slink and how does it work?',
    answer: (
      <p>
        Slinks are words or short phrases that when triggered by entering them into a web browser
        address bar prefaced by the “slink.com/” domain, automatically redirect the browser to a URL
        of the slink owner’s choosing. E.g. we have set up the slink ‘music’ to redirect the browser
        to ‘https://en.wikipedia.org/wiki/music’. You can try this by entering the following into a
        browser or clicking on it: <b>slink.com/music</b>
      </p>
    ),
  },
  {
    id: 'faq-free',
    question: 'How long does a free Slink last?',
    answer: (
      <p>
        Free Slinks are active for 30 days. We’ll email you before it expires so you can log in and
        renew it — renewing is free too.
      </p>
    ),
  },
  {
    id: 'faq-premium',
    question: 'What makes a Slink premium?',
    answer: (
      <p>
        Short and unique keywords of four characters or fewer, like slink.com/shop, are premium
        Slinks at $999/year. Longer keywords are $99/year.
      </p>
    ),
  },
  {
    id: 'faq-change',
    question: 'Can I change where my Slink points?',
    answer: (
      <p>
        Yes. You can point your Slink, and each of its subslinks, to a new URL at any time from your
        dashboard.
      </p>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="visually-hidden">
        Frequently asked questions
      </h2>
      <div className="faq__list">
        <Accordion items={faqs} defaultOpen="faq-what" />
      </div>
      <img src={dancers} alt="" width="827" height="776" className="faq__art" />
    </section>
  );
}
