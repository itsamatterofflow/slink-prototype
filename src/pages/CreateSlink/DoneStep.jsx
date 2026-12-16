// Figma: "create slink 06" (7:2072) — account created + OPEN DASHBOARD.
// Signed-in variant ("Slink added") is not in Figma. Props: isNewAccount.
import { Link } from 'react-router';
import StepTitle from './StepTitle.jsx';
import Button from '../../components/Button.jsx';

export default function DoneStep({ isNewAccount }) {
  return (
    <div className="step">
      <StepTitle>
        {isNewAccount ? 'Account created.' : 'Slink added to your account.'} Continue to the
        dashboard to manage your new <span className="accent">Slink</span>!
      </StepTitle>
      <div className="step__actions">
        <Button as={Link} to="/dashboard">
          Open dashboard
        </Button>
      </div>
    </div>
  );
}
