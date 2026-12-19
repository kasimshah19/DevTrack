import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { ROUTES } from '../utils/constants.js';

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: '', barClass: '' };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (/[a-zA-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
  if (password.length >= 10 && /[^a-zA-Z0-9]/.test(password)) score += 1;

  if (score <= 1) return { level: 1, label: 'Weak', barClass: 'bg-red-500' };
  if (score === 2) return { level: 2, label: 'Medium', barClass: 'bg-amber-500' };
  return { level: 3, label: 'Strong', barClass: 'bg-emerald-500' };
}

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(form.password);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 50) {
      nextErrors.name = 'Name must be between 2 and 50 characters';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please provide a valid email address';
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    } else if (!/[a-zA-Z]/.test(form.password)) {
      nextErrors.password = 'Password must contain at least one letter';
    } else if (!/[0-9]/.test(form.password)) {
      nextErrors.password = 'Password must contain at least one number';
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
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      toast.success('Account created successfully');
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (error) {
      if (Array.isArray(error.errors) && error.errors.length > 0) {
        const fieldErrors = {};
        for (const item of error.errors) {
          if (item.field) fieldErrors[item.field] = item.message;
        }
        setErrors(fieldErrors);
      }
      toast.error(error.message || 'Unable to create account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-semibold text-slate-900 dark:text-zinc-100">
        Create your DevTrack account
      </h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
        Set up your developer profile to start tracking issues.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <Input
          label="Full Name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Kasim Shah"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <div>
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Minimum 6 characters"
            hint="Use at least 6 characters with a letter and a number."
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          {form.password && (
            <div className="mt-2 space-y-1">
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`h-1 rounded-full transition-colors duration-150 ${
                      step <= strength.level
                        ? strength.barClass
                        : 'bg-slate-200 dark:bg-zinc-800'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Strength: <span className="font-medium">{strength.label}</span>
              </p>
            </div>
          )}
        </div>

        <Button type="submit" loading={submitting} className="w-full">
          {submitting ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-zinc-400">
        Already have an account?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
