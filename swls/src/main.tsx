import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root')!;
const hasSsrContent =
  rootElement.innerHTML.trim().length > 0 &&
  !rootElement.innerHTML.includes('<!--ssr-outlet-->');

const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (hasSsrContent) {
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}
