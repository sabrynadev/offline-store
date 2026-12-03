import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource-variable/space-grotesk';
import '@fontsource/space-mono/latin-400.css';
import 'lenis/dist/lenis.css';
import './styles.css';
import './pages.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>,
);
