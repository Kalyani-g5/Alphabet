import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import UnderConstruction from '../../SUC';
import { NotFound } from '../../shared/components';
import { ROUTE_PATHS } from './routes';

// Lazy load components from features and remaining root components
const Home = lazy(() => import('../../Home'));
const Level = lazy(() => import('../../features/typing/components/Level'));
const Platform = lazy(() => import('../../features/typing/components/Platform'));
const LoginForm = lazy(() => import('../../features/auth/components/Login'));
const Registration = lazy(() =>
  import('../../features/registration').then((module) => ({ default: module.Registration }))
);
const Account = lazy(() => import('../../features/auth/components/Account'));
const Edition = lazy(() => import('../../Edition'));
const Dashboard = lazy(() => import('../../features/dashboard/components/Dashboard'));
const Certification = lazy(() => import('../../features/dashboard/components/Certification'));
const Help = lazy(() => import('../../features/dashboard/components/Help'));
const Reports = lazy(() => import('../../features/reports/components/Reports'));
const LambdaLevel = lazy(() => import('../../features/programming/components/LambdaLevel'));
const Program = lazy(() => import('../../features/programming/components/Program'));
const Admin = lazy(() => import('../../Admin'));

const LoadingSpinner = () => (
  <div className="loading-spinner">
    <div>Loading...</div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: ROUTE_PATHS.ROOT,
    element: <UnderConstruction />,
  },
  {
    path: ROUTE_PATHS.HOME,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Home />
      </Suspense>
    ),
  },
  {
    path: ROUTE_PATHS.LOGIN,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <LoginForm />
      </Suspense>
    ),
  },
  {
    path: ROUTE_PATHS.SIGNUP,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Registration />
      </Suspense>
    ),
  },
  {
    path: ROUTE_PATHS.ADMIN,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Admin />
      </Suspense>
    ),
  },

  {
    path: ROUTE_PATHS.LEVEL,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Level />
      </Suspense>
    ),
  },
  {
    path: ROUTE_PATHS.PLATFORM,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Platform />
      </Suspense>
    ),
  },
  {
    path: ROUTE_PATHS.EDITION,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Edition />
      </Suspense>
    ),
  },
  {
    path: ROUTE_PATHS.DASHBOARD,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Dashboard />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: null,
      },
      {
        path: 'help',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Help />
          </Suspense>
        ),
      },
      {
        path: 'reports',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Reports />
          </Suspense>
        ),
      },
      {
        path: 'accounts',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Account />
          </Suspense>
        ),
      },
      {
        path: 'lambda',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <LambdaLevel />
          </Suspense>
        ),
      },
      {
        path: 'certification',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Certification />
          </Suspense>
        ),
      },
      {
        path: 'alpha',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Level />
          </Suspense>
        ),
      },
      {
        path: 'beta',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Level />
          </Suspense>
        ),
      },
      {
        path: 'gamma',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Level />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: ROUTE_PATHS.PROGRAM,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Program />
      </Suspense>
    ),
  },
  // SEO-friendly Lambda program routes
  {
    path: '/lambda',
    children: [
      {
        path: 'program',
        children: [
          {
            path: 'cpp',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <Program />
              </Suspense>
            ),
          },
          {
            path: 'python',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <Program />
              </Suspense>
            ),
          },
          {
            path: 'rust',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <Program />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
  // SEO-friendly Alpha lesson routes
  {
    path: '/alpha',
    children: [
      {
        path: 'lessons',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Level />
          </Suspense>
        ),
      },
      {
        path: 'lessons/:lessonId',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Platform />
          </Suspense>
        ),
      },
    ],
  },
  // SEO-friendly Beta lesson routes
  {
    path: '/beta',
    children: [
      {
        path: 'lessons',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Level />
          </Suspense>
        ),
      },
      {
        path: 'lessons/:lessonId',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Platform />
          </Suspense>
        ),
      },
    ],
  },
  // SEO-friendly Gamma lesson routes
  {
    path: '/gamma',
    children: [
      {
        path: 'lessons',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Level />
          </Suspense>
        ),
      },
      {
        path: 'lessons/:lessonId',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Platform />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
