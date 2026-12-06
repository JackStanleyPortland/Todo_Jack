// src/main.jsx
// Entry point: mounts the app into #root. Uses React 19's createRoot (the
// ReactDOM.render call Create React App generated was removed in React 19).
// The generated service-worker file was dropped: it was only ever called to
// unregister, and this app has never been deployed, so no worker exists.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
