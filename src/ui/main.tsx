import React from 'react';
import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from './ErrorBoundary';
import { App2 } from '../ui2/App2';
import { ConfirmProvider } from '../ui2/Confirm';
import { observeUiTranslations } from '../ui2/i18n';

document.documentElement.dataset.ui = 'v2';

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

observeUiTranslations(root);

createRoot(root).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ConfirmProvider>
        <App2 />
      </ConfirmProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
