import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// GitHub Pages SPA fallback: restore the original path after 404 redirect
const spaRedirect = sessionStorage.getItem('spa-redirect');
if (spaRedirect && window.location.pathname.endsWith('/Mahnoor-Digital-Solution-/')) {
  sessionStorage.removeItem('spa-redirect');
  window.history.replaceState(null, '', '/Mahnoor-Digital-Solution-' + spaRedirect);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
