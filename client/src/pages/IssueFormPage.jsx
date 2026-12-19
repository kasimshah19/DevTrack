import { Link } from 'react-router-dom';
import { ArrowLeft, FilePlus2 } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { ROUTES } from '../utils/constants.js';

export default function IssueFormPage() {
  return (
    <Card>
      <EmptyState
        icon={FilePlus2}
        title="Create & Edit Issue form arrives in Phase 3"
        description="Developers will be able to log bugs, assign priorities, and track resolution progress from this view."
        action={
          <Link to={ROUTES.ISSUES}>
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" />
              Back to Issues
            </Button>
          </Link>
        }
      />
    </Card>
  );
}
