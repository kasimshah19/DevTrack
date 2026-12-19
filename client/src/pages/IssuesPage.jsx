import { Link } from 'react-router-dom';
import { CirclePlus, ListTodo } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { ROUTES } from '../utils/constants.js';

export default function IssuesPage() {
  return (
    <Card>
      <EmptyState
        icon={ListTodo}
        title="Issue tracking arrives in Phase 3"
        description="Searchable, filterable issue lists with status and priority workflows will be connected here."
        action={
          <Link to={ROUTES.ISSUE_NEW}>
            <Button>
              <CirclePlus className="h-4 w-4" />
              Preview New Issue
            </Button>
          </Link>
        }
      />
    </Card>
  );
}
