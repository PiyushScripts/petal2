import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/style.css';
import './styles/react.css';

// Entry point: React takes over <div id="root"> in index.html.
// React keeps a Virtual DOM (a lightweight copy of the page in memory); on every state change it
// compares the new Virtual DOM with the previous one and updates only the real DOM nodes that changed.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter: React Router DOM keeps the URL and the shown page in sync */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
