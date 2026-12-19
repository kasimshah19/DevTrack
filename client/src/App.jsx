import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import PublicOnlyRoute from './components/PublicOnlyRoute.jsx';
import Spinner from './components/ui/Spinner.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { useDocumentTitle } from './hooks/useDocumentTitle.js';
import AuthLayout from './layouts/AuthLayout.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import { ROUTES } from './utils/constants.js';

const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));
const IssuesPage = lazy(() => import('./pages/IssuesPage.jsx'));
const IssueFormPage = lazy(() => import('./pages/IssueFormPage.jsx'));
const IssueDetailPage = lazy(() => import('./pages/IssueDetailPage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner size="lg" className="text-indigo-600 dark:text-indigo-400" />
    </div>
  );
}

function TitledRoute({ title, exact = false, element }) {
  useDocumentTitle(title, exact);
  return element;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: 'var(--surface-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.875rem',
                },
              }}
            />
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route
                  path={ROUTES.HOME}
                  element={
                    <TitledRoute
                      title="DevTrack | Issue & Bug Tracking for Software Teams"
                      exact
                      element={<LandingPage />}
                    />
                  }
                />

                <Route element={<PublicOnlyRoute />}>
                  <Route element={<AuthLayout />}>
                    <Route
                      path={ROUTES.LOGIN}
                      element={<TitledRoute title="Sign In" element={<LoginPage />} />}
                    />
                    <Route
                      path={ROUTES.REGISTER}
                      element={<TitledRoute title="Create Account" element={<RegisterPage />} />}
                    />
                  </Route>
                </Route>

                <Route element={<ProtectedRoute />}>
                  <Route element={<MainLayout />}>
                    <Route
                      path={ROUTES.DASHBOARD}
                      element={<TitledRoute title="Dashboard" element={<DashboardPage />} />}
                    />
                    <Route
                      path={ROUTES.ISSUES}
                      element={<TitledRoute title="Issues" element={<IssuesPage />} />}
                    />
                    <Route
                      path={ROUTES.ISSUE_NEW}
                      element={<TitledRoute title="New Issue" element={<IssueFormPage />} />}
                    />
                    <Route
                      path={ROUTES.ISSUE_DETAIL}
                      element={<TitledRoute title="Issue Details" element={<IssueDetailPage />} />}
                    />
                    <Route
                      path={ROUTES.ISSUE_EDIT}
                      element={<TitledRoute title="Edit Issue" element={<IssueFormPage />} />}
                    />
                  </Route>
                </Route>

                <Route
                  path="*"
                  element={<TitledRoute title="Page Not Found" element={<NotFoundPage />} />}
                />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
