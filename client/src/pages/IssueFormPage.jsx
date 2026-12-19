import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bug, CheckSquare, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Input from '../components/ui/Input.jsx';
import Select from '../components/ui/Select.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import Textarea from '../components/ui/Textarea.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useIssue } from '../hooks/useIssue.js';
import { createIssue, updateIssue } from '../services/issue.service.js';
import { PRIORITY_LIST, ROUTES, TYPE_LIST } from '../utils/constants.js';

const INITIAL_FORM = {
  title: '',
  description: '',
  type: 'bug',
  priority: 'medium',
};

export default function IssueFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { issue, loading, error: loadError, notFound } = useIssue(isEdit ? id : null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [initialSnapshot, setInitialSnapshot] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit && issue) {
      const loaded = {
        title: issue.title || '',
        description: issue.description || '',
        type: issue.type || 'bug',
        priority: issue.priority || 'medium',
      };
      setForm(loaded);
      setInitialSnapshot(loaded);
    }
  }, [isEdit, issue]);

  const isDirty =
    form.title !== initialSnapshot.title ||
    form.description !== initialSnapshot.description ||
    form.type !== initialSnapshot.type ||
    form.priority !== initialSnapshot.priority;

  useEffect(() => {
    if (!isDirty) return undefined;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const validate = () => {
    const nextErrors = {};
    const titleLen = form.title.trim().length;
    const descLen = form.description.trim().length;

    if (titleLen < 3 || titleLen > 120) {
      nextErrors.title = 'Title must be between 3 and 120 characters';
    }
    if (descLen < 10 || descLen > 5000) {
      nextErrors.description = 'Description must be between 10 and 5000 characters';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        type: form.type,
        priority: form.priority,
      };

      const res = isEdit ? await updateIssue(id, payload) : await createIssue(payload);
      toast.success(isEdit ? 'Issue updated successfully' : 'Issue created successfully');
      navigate(`/issues/${res.data.issue.id}`, { replace: true });
    } catch (err) {
      if (Array.isArray(err.errors) && err.errors.length > 0) {
        const fieldErrors = {};
        for (const item of err.errors) {
          if (item.field) fieldErrors[item.field] = item.message;
        }
        setErrors(fieldErrors);
      }
      toast.error(err.message || 'Unable to save issue');
    } finally {
      setSubmitting(false);
    }
  };

  if (isEdit && loading) {
    return (
      <Card className="mx-auto max-w-2xl space-y-4 p-6">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-10 w-40" />
      </Card>
    );
  }

  if (isEdit && (notFound || loadError)) {
    return (
      <Card className="mx-auto max-w-2xl">
        <EmptyState
          icon={ShieldAlert}
          title={notFound ? 'Issue not found' : 'Unable to load issue'}
          description={loadError || 'The requested issue could not be found.'}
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

  const isOwner = isEdit && issue?.createdBy?.id === user?.id;
  const isClosed = isEdit && issue?.status === 'closed';

  if (isEdit && issue && (!isOwner || isClosed)) {
    return (
      <Card className="mx-auto max-w-2xl">
        <EmptyState
          icon={ShieldAlert}
          title="You cannot edit this issue"
          description={
            isClosed
              ? 'Closed issues are locked and cannot be edited.'
              : 'Only the creator of this issue can modify its details.'
          }
          action={
            <Link to={`/issues/${id}`}>
              <Button variant="secondary">
                <ArrowLeft className="h-4 w-4" />
                Back to Issue
              </Button>
            </Link>
          }
        />
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Link
        to={isEdit ? `/issues/${id}` : ROUTES.ISSUES}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-4 w-4" />
        {isEdit ? 'Back to Issue' : 'Back to Issues'}
      </Link>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-zinc-100">
          {isEdit ? 'Edit Issue' : 'Create New Issue'}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
          {isEdit
            ? 'Update the issue details below.'
            : 'Provide clear reproduction steps or task requirements.'}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <Input
              label="Title"
              name="title"
              placeholder="e.g., Auth token refresh fails on expired session"
              value={form.title}
              onChange={handleChange}
              error={errors.title}
              maxLength={120}
            />
            <p className="mt-1 text-right font-mono text-[11px] text-slate-400 dark:text-zinc-500">
              {form.title.trim().length}/120
            </p>
          </div>

          <div>
            <Textarea
              label="Description"
              name="description"
              rows={6}
              placeholder="Describe what happened, expected behavior, and steps to reproduce..."
              value={form.description}
              onChange={handleChange}
              error={errors.description}
              maxLength={5000}
            />
            <p className="mt-1 text-right font-mono text-[11px] text-slate-400 dark:text-zinc-500">
              {form.description.trim().length}/5000
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <span className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                Type
              </span>
              <div className="grid grid-cols-2 gap-2">
                {TYPE_LIST.map((item) => {
                  const Icon = item.value === 'task' ? CheckSquare : Bug;
                  const active = form.type === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, type: item.value }))}
                      aria-pressed={active}
                      className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors ${
                        active
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Select
              label="Priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              options={PRIORITY_LIST}
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-zinc-800">
            <Link to={isEdit ? `/issues/${id}` : ROUTES.ISSUES}>
              <Button variant="secondary" disabled={submitting}>
                Cancel
              </Button>
            </Link>
            <Button type="submit" loading={submitting}>
              {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Issue'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
