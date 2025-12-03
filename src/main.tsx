import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/tailwind.css';
import 'react-toastify/dist/ReactToastify.css';

/**
 * Start MSW (Mock Service Worker) in development mode
 */
async function enableMocking() {
  if (import.meta.env.DEV) {
    try {
      const { worker } = await import('./mocks/browser');

      // Start the worker and wait for it to be ready
      await worker.start({
        onUnhandledRequest: 'bypass',
        serviceWorker: {
          url: '/mockServiceWorker.js',
          options: {
            scope: '/'
          }
        },
        // This helps with cache issues during development
        quiet: false,
      });
      console.log('[MSW] Mocking enabled');
    } catch (error) {
      console.warn('[MSW] Failed to start service worker. Continuing without mocking.', error);
      // Continue without mocking - app will work with real API calls
    }
  }
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
