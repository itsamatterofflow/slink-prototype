import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { MotionConfig } from 'motion/react';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import DemoPanel from './components/DemoPanel.jsx';

const Home = lazy(() => import('./pages/Home/Home.jsx'));
const CreateSlink = lazy(() => import('./pages/CreateSlink/CreateSlink.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard.jsx'));
const Placeholder = lazy(() => import('./pages/Placeholder.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const ComponentGallery = import.meta.env.DEV
  ? lazy(() => import('./pages/ComponentGallery.jsx'))
  : null;

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={basename}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ErrorBoundary>
          <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<CreateSlink />} />
              <Route path="/new-slink" element={<CreateSlink standalone />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/login" element={<Placeholder title="Log in" />} />
              <Route path="/contact" element={<Placeholder title="Contact us" />} />
              <Route path="/terms" element={<Placeholder title="Terms and Conditions" />} />
              <Route path="/privacy" element={<Placeholder title="Privacy Policy" />} />
              {ComponentGallery && <Route path="/components" element={<ComponentGallery />} />}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <DemoPanel />
      </BrowserRouter>
    </MotionConfig>
  );
}
