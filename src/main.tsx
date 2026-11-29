import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';

import './styles/theme.css';
import { App } from './App';

const isHostedDeployment =
  typeof window !== 'undefined' &&
  !['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {isHostedDeployment && (
      <>
        <Analytics />
        <SpeedInsights />
      </>
    )}
  </StrictMode>,
);
