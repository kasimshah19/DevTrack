import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { ROUTES } from '../utils/constants.js';

export default function IssueDetailPage() {
  const { id } = useParams();

  return (
    <Card>
      <EmptyState
        icon={FileText}
        title={`Issue #${id} details arrive in Phase 3`}
        description="Full issue descriptions, status transitions, and metadata will appear on this page."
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
