import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, Edit3, FileSearch, Lock, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import ConfirmDialog from '../components/issues/ConfirmDialog.jsx';
import PriorityBadge from '../components/issues/PriorityBadge.jsx';
import ResolveModal from '../components/issues/ResolveModal.jsx';
import StatusBadge from '../components/issues/StatusBadge.jsx';
import StatusStepper from '../components/issues/StatusStepper.jsx';
import TypeBadge from '../components/issues/TypeBadge.jsx';
import UserAvatar from '../components/issues/UserAvatar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useIssue } from '../hooks/useIssue.js';
import { changeIssueStatus, deleteIssue } from '../services/issue.service.js';
import { ALLOWED_TRANSITIONS, ROUTES, STATUS_LABELS } from '../utils/constants.js';
import { formatAbsoluteDate } from '../utils/formatDate.js';

export default function IssueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { issue, setIssue, loading, error, notFound, refetch } = useIssue(id);

  const [resolveOpen, setResolveOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  if (loading) {
    return (
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4 p-6 lg:col-span-2">
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-40 w-full" />
        </Card>
        <Card className="space-y-4 p-6">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
        </Card>
      </div>
    );
  }

  if (notFound) {
    return (
      <Card>
        <EmptyState
          icon={FileSearch}
          title="Issue not found"
          description="This issue may have been deleted or the URL is invalid."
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

  if (error || !issue) {
    return (
      <Card>
        <EmptyState
          icon={AlertTriangle}
          title="Unable to load issue"
          description={error || 'Something went wrong.'}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      </Card>
    );
  }

  const isOwner = issue.createdBy?.id === user?.id;
  const nextStatuses = ALLOWED_TRANSITIONS[issue.status] || [];

  const handleStatusChange = async (nextStatus, resolutionNote) => {
    setStatusLoading(true);
    try {
      const payload = resolutionNote
        ? { status: nextStatus, resolutionNote }
        : { status: nextStatus };
      const res = await changeIssueStatus(issue.id, payload);
      setIssue(res.data.issue);
      setResolveOpen(false);
      toast.success(`Status updated to ${STATUS_LABELS[nextStatus]}`);
    } catch (err) {
      toast.error(err.message || 'Unable to update status');
    } finally {
      setStatusLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteIssue(issue.id);
      toast.success('Issue deleted successfully');
      navigate(ROUTES.ISSUES, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Unable to delete issue');
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={ROUTES.ISSUES}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Issues
        </Link>

        {isOwner ? (
          <div className="flex items-center gap-2">
            {issue.status !== 'closed' && (
              <Link to={`/issues/${issue.id}/edit`}>
                <Button variant="secondary" size="sm">
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </Button>
              </Link>
            )}
            <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </Button>
          </div>
        ) : (
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
            <Lock className="h-3.5 w-3.5" />
            Only the creator can modify this issue
          </p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="space-y-5 lg:col-span-2">
          <Card className="space-y-4 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <TypeBadge type={issue.type} />
              <span className="font-mono text-xs text-slate-400 dark:text-zinc-500">
                #{issue.id.slice(-6)}
              </span>
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
              {issue.title}
            </h2>

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
              {issue.description}
            </p>

            <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-zinc-800 dark:text-zinc-400">
              <span>Created {formatAbsoluteDate(issue.createdAt)}</span>
              <span>Updated {formatAbsoluteDate(issue.updatedAt)}</span>
            </div>
          </Card>

          {issue.resolutionNote && (
            <Card className="border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                    Resolution Note
                  </h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-emerald-800 dark:text-emerald-300">
                    {issue.resolutionNote}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Status workflow */}
          <Card className="space-y-4 p-6">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Workflow Progress
            </h3>
            <StatusStepper currentStatus={issue.status} />

            {isOwner && nextStatuses.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-zinc-800">
                <span className="mr-1 text-xs font-medium text-slate-500 dark:text-zinc-400">
                  Move to:
                </span>
                {nextStatuses.map((nextStatus) => (
                  <Button
                    key={nextStatus}
                    size="sm"
                    variant={nextStatus === 'resolved' ? 'primary' : 'secondary'}
                    loading={statusLoading}
                    onClick={() =>
                      nextStatus === 'resolved'
                        ? setResolveOpen(true)
                        : handleStatusChange(nextStatus)
                    }
                  >
                    {nextStatus === 'in_progress' && issue.status === 'resolved'
                      ? 'Reopen (In Progress)'
                      : STATUS_LABELS[nextStatus]}
                  </Button>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar metadata */}
        <div className="space-y-4">
          <Card className="space-y-4 p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Details</h3>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500 dark:text-zinc-400">Status</dt>
                <dd>
                  <StatusBadge status={issue.status} />
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500 dark:text-zinc-400">Priority</dt>
                <dd>
                  <PriorityBadge priority={issue.priority} />
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500 dark:text-zinc-400">Type</dt>
                <dd>
                  <TypeBadge type={issue.type} />
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-zinc-800">
                <dt className="text-slate-500 dark:text-zinc-400">Creator</dt>
                <dd className="flex items-center gap-2">
                  <UserAvatar name={issue.createdBy?.name} size="sm" />
                  <span className="font-medium text-slate-900 dark:text-zinc-100">
                    {issue.createdBy?.name || 'Unknown'}
                  </span>
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500 dark:text-zinc-400">Created</dt>
                <dd className="text-xs text-slate-700 dark:text-zinc-300">
                  {formatAbsoluteDate(issue.createdAt)}
                </dd>
              </div>
              {issue.resolvedAt && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500 dark:text-zinc-400">Resolved</dt>
                  <dd className="text-xs text-slate-700 dark:text-zinc-300">
                    {formatAbsoluteDate(issue.resolvedAt)}
                  </dd>
                </div>
              )}
            </dl>
          </Card>
        </div>
      </div>

      <ResolveModal
        open={resolveOpen}
        loading={statusLoading}
        onClose={() => setResolveOpen(false)}
        onConfirm={(note) => handleStatusChange('resolved', note)}
      />

      <ConfirmDialog
        open={deleteOpen}
        loading={deleteLoading}
        title="Delete issue"
        description="This action cannot be undone. The issue and its history will be permanently removed."
        confirmLabel={deleteLoading ? 'Deleting...' : 'Delete Issue'}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
