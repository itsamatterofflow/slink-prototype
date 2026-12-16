// Figma: "home v2a" 13:215 — landing page. Built in step 3. No props.
import { Link } from 'react-router';

export default function Home() {
  return (
    <main id="main" className="placeholder-page">
      <span className="placeholder-tag">Landing page — step 3</span>
      <h1>Use Smarter Links Everyone Will Remember</h1>
      <Link to="/create?url=https://www.yourlink.com/blog/the-blog-2022">Claim your Slink</Link>
    </main>
  );
}
