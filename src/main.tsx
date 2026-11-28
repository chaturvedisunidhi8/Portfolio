import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { currentPage } from './data/nav';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App page={currentPage()} />
  </StrictMode>,
);
