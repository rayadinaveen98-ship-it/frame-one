import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { CinematicWorkbenchPreview } from './components/CinematicWorkbenchPreview';
import { registerOfflineWorker } from './pwa';
import { registerAndroidBack } from './android-back';

const el = document.getElementById('root');
if (!el) throw new Error('Application mount element is missing');

// Explicit QA-only entry: opt-in URL, no automatic navigation, account, or
// real lesson/project storage. Keeps the original APK Home route unchanged.
// Remove this entry before production promotion if the design is not accepted.
const designPreview = import.meta.env.VITE_WORKBENCH_PREVIEW === 'gate-b'
  || new URLSearchParams(window.location.search).get('workbench-preview') === 'gate-b';

createRoot(el).render(designPreview ? <CinematicWorkbenchPreview /> : <App />);
// Deliberately no StrictMode during the temporary legacy event-listener bridge.

if (!designPreview) {
  registerOfflineWorker();
  // Android-native only. The web/PWA does not intercept browser Back.
  void registerAndroidBack().catch(() => {
    console.warn('Frame One native Back handler was unavailable.');
  });
}
