import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { Login } from '../pages/Login';
import { NotFound } from '../pages/NotFound';
import { ItemDetail } from '../pages/ItemDetail';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { PageSkeleton } from '../components/ui/Skeleton';
import { MainLayout } from './MainLayout';

const Dashboard = lazy(() =>
  import('../pages/Dashboard').then((module) => ({ default: module.Dashboard }))
);
const Items = lazy(() =>
  import('../pages/Items').then((module) => ({ default: module.Items }))
);
const Settings = lazy(() =>
  import('../pages/Settings').then((module) => ({ default: module.Settings }))
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useSelector((state: RootState) => !!state.auth.token);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route
          path="dashboard"
          element={
            <ErrorBoundary>
              <Suspense fallback={<PageSkeleton />}>
                <Dashboard />
              </Suspense>
            </ErrorBoundary>
          }
        />

        <Route
          path="items"
          element={
            <Suspense fallback={<PageSkeleton />}>
              <Items />
            </Suspense>
          }
        />

        <Route path="items/:id" element={<ItemDetail />} />

        <Route
          path="settings"
          element={
            <Suspense fallback={<PageSkeleton />}>
              <Settings />
            </Suspense>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
