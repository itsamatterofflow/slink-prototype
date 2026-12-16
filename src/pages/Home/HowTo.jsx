// Figma: Group 28 (13:480) — "How to Slink": Assign / Reserve / Share on yellow.
export default function HowTo() {
  return (
    <section id="how-it-works" className="howto" aria-labelledby="howto-title">
      <h2 id="howto-title" className="section-title">
        How to <em>Slink</em>
      </h2>
      <ol className="howto__steps">
        <li>
          <h3>Assign</h3>
          <p>
            Copy/Paste the URL you want people to be redirected to when they use your Slink in any
            browser like this:
          </p>
          <span className="howto__url" style={{ rotate: '-3deg' }}>
            https://<b>slink.com/</b>
            <span>your-slink</span>
          </span>
        </li>
        <li>
          <h3>Reserve</h3>
          <p>
            Choose the words that are important to you or your business. Turn each one of them into
            a slink. Don’t let somebody beat you to it!
          </p>
        </li>
        <li>
          <h3>Share</h3>
          <p>
            Now you have a powerful, memorable link to drive traffic with. Promote it everywhere. No
            one will forget how to reach you.
          </p>
        </li>
      </ol>
    </section>
  );
}
