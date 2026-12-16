// Figma: "create slink 06" (7:2072) — account created + OPEN DASHBOARD.
// Signed-in variant ("Slink added") is not in Figma. Props: headingRef, isNewAccount.
import { Link } from 'react-router';
import Button from '../../components/Button.jsx';

export default function DoneStep({ headingRef, isNewAccount }) {
  return (
    <div className="step">
      <h1 ref={headingRef} tabIndex={-1} className="step__title">
        {isNewAccount ? 'Account created.' : 'Slink added to your account.'} Continue to the
        dashboard to manage your new <span className="accent">Slink</span>!
      </h1>
      <div className="step__actions">
        <Button as={Link} to="/dashboard">
          Open dashboard
        </Button>
      </div>
    </div>
  );
}
