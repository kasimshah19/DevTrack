import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Inbox, Plus, Sparkles, Trash2 } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useCountUp } from '../../hooks/useCountUp.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { ROUTES } from '../../utils/constants.js';

const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

const PRIORITY_BADGE = {
  Low: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  Medium: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  High: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  Critical: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
};

const STATUS_BADGE = {
  Open: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
  'In Progress': 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
  Resolved: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
  Closed: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
};

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Fix mobile menu Escape key',
    type: 'Bug',
    priority: 'High',
    status: 'Open',
    note: '',
  },
];

/**
 * Client-side interactive sandbox with animated stat pills, empty state, and rule hints.
 * @param {{ isAuthenticated: boolean }} props
 */
export default function TryItDemoSection({ isAuthenticated }) {
  const { ref, visible } = useScrollReveal();
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Bug');
  const [priority, setPriority] = useState('High');
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [feedback, setFeedback] = useState(null);
  const [resolvingId, setResolvingId] = useState(null);
  const [noteInput, setNoteInput] = useState('');

  const openTarget = items.filter((i) => i.status === 'Open').length;
  const inProgressTarget = items.filter((i) => i.status === 'In Progress').length;
  const resolvedTarget = items.filter((i) => i.status === 'Resolved').length;

  const openCount = useCountUp(openTarget, visible, 260);
  const inProgressCount = useCountUp(inProgressTarget, visible, 260);
  const resolvedCount = useCountUp(resolvedTarget, visible, 260);

  const handleCreate = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (trimmed.length < 3) {
      setFeedback({ type: 'error', text: 'Enter at least 3 characters for the issue title.' });
      return;
    }
    if (items.length >= 5) {
      setFeedback({ type: 'error', text: 'Demo limit reached (max 5 issues). Remove one or reload.' });
      return;
    }
    setItems((prev) => [
      { id: Date.now(), title: trimmed, type, priority, status: 'Open', note: '' },
      ...prev,
    ]);
    setTitle('');
    setFeedback({ type: 'success', text: 'Issue created with Open status.' });
  };

  const handleMoveNext = (item) => {
    if (item.status === 'Open') {
      setItems((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, status: 'In Progress' } : row))
      );
      setFeedback({ type: 'success', text: `Moved "${item.title}" to In Progress.` });
      return;
    }
    if (item.status === 'In Progress') {
      setResolvingId(item.id);
      setNoteInput('');
      setFeedback({ type: 'info', text: 'Add a short resolution note before resolving.' });
      return;
    }
    if (item.status === 'Resolved') {
      setItems((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, status: 'Closed' } : row))
      );
      setFeedback({ type: 'success', text: `Closed "${item.title}".` });
    }
  };

  const handleInvalidClose = () => {
    setFeedback({
      type: 'error',
      text: 'Cannot move from Open to Closed. Allowed next: In Progress',
    });
  };

  const handleConfirmResolve = (itemId) => {
    const trimmed = noteInput.trim();
    if (!trimmed) {
      setFeedback({ type: 'error', text: 'Resolution note is required before resolving.' });
      return;
    }
    setItems((prev) =>
      prev.map((row) =>
        row.id === itemId ? { ...row, status: 'Resolved', note: trimmed } : row
      )
    );
    setResolvingId(null);
    setNoteInput('');
    setFeedback({ type: 'success', text: 'Issue marked Resolved with your resolution note.' });
  };

  const handleRemove = (itemId) => {
    setItems((prev) => prev.filter((row) => row.id !== itemId));
    if (resolvingId === itemId) setResolvingId(null);
  };

  return (
    <section
      id="try-it"
      ref={ref}
      aria-labelledby="try-it-heading"
      className={`reveal-section section-pad scroll-mt-24 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Interactive Sandbox
          </p>
          <h2
            id="try-it-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Try DevTrack right here
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Create a sample issue and test how status transitions work.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-md sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                Try it (simulation, nothing is saved)
              </span>
              <button
                type="button"
                onClick={handleInvalidClose}
                className="inline-flex min-h-8 items-center gap-1 rounded-full border border-red-200 bg-red-50/80 px-2.5 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                <Sparkles className="h-3 w-3" />
                Try an invalid move
              </button>
            </div>

            {/* 3 proper stat pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/60 dark:text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                Open: {openCount}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-xs font-semibold text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/60 dark:text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                In Progress: {inProgressCount}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Resolved: {resolvedCount}
              </span>
            </div>
          </div>

          <form onSubmit={handleCreate} className="mt-4 grid gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
            <label htmlFor="try-it-title" className="sr-only">
              Issue title
            </label>
            <input
              id="try-it-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Fix broken filter reset button"
              maxLength={80}
              className="min-h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
            />

            <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
              {['Bug', 'Task'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`min-h-8 rounded-lg px-3 text-xs font-medium transition-colors ${
                    type === t
                      ? 'bg-white text-slate-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100'
                      : 'text-slate-500 hover:text-slate-800 dark:text-zinc-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`min-h-9 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    priority === p
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/70 dark:text-indigo-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <Button type="submit" size="md" className="min-h-10 rounded-xl">
              <Plus className="h-4 w-4" />
              Create issue
            </Button>
          </form>

          <div aria-live="polite" className="mt-3">
            {feedback && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm ${
                  feedback.type === 'error'
                    ? 'border-red-200 bg-red-50 text-red-800 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-200'
                    : feedback.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-200'
                }`}
              >
                {feedback.type === 'error' ? (
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          {items.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center dark:border-zinc-800 dark:bg-zinc-950/50">
              <Inbox className="h-7 w-7 text-slate-400 dark:text-zinc-500" />
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-zinc-300">
                No sample issues yet
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                Type a title above and click Create issue to test the workflow.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
                        {item.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="text-xs text-slate-500 dark:text-zinc-400">{item.type}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${PRIORITY_BADGE[item.priority]}`}
                        >
                          {item.priority}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE[item.status]}`}
                        >
                          {item.status}
                        </span>
                        {item.note && (
                          <span className="text-xs text-emerald-700 dark:text-emerald-400">
                            · Note: {item.note}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.status !== 'Closed' && (
                        <button
                          type="button"
                          onClick={() => handleMoveNext(item)}
                          className="min-h-9 rounded-lg border border-indigo-200 bg-indigo-50 px-3 text-xs font-medium text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300"
                        >
                          Move to next status
                        </button>
                      )}
                      {item.status === 'Open' && (
                        <button
                          type="button"
                          onClick={handleInvalidClose}
                          className="min-h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          Close
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {resolvingId === item.id && (
                    <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 sm:flex-row dark:border-zinc-800">
                      <label htmlFor={`note-${item.id}`} className="sr-only">
                        Resolution note
                      </label>
                      <input
                        id={`note-${item.id}`}
                        type="text"
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder="Write a resolution note (required)..."
                        className="min-h-9 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                      />
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          size="sm"
                          className="min-h-9"
                          onClick={() => handleConfirmResolve(item.id)}
                        >
                          Save &amp; Resolve
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="min-h-9"
                          onClick={() => setResolvingId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-zinc-800">
            <p className="text-sm font-medium text-slate-700 dark:text-zinc-300">
              Like it? Create your free account
            </p>
            <Link to={isAuthenticated ? ROUTES.DASHBOARD : ROUTES.REGISTER}>
              <Button size="sm" className="btn-shine min-h-10 rounded-xl px-4">
                {isAuthenticated ? 'Go to dashboard' : 'Create free account'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
