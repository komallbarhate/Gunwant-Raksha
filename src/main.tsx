import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource/montserrat/300.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import './index.css';
import App from './App.tsx';

async function preloadFonts() {
  if (typeof document === 'undefined' || !document.fonts?.load) return;

  await Promise.race([
    Promise.allSettled([
      document.fonts.load('400 1em "Great Vibes"'),
      document.fonts.load('400 1em "Cormorant Garamond"'),
      document.fonts.load('italic 400 1em "Cormorant Garamond"'),
      document.fonts.load('400 1em "Playfair Display"'),
      document.fonts.load('400 1em "Montserrat"'),
      document.fonts.load('500 1em "Montserrat"'),
    ]),
    new Promise((resolve) => window.setTimeout(resolve, 4000)),
  ]);
}

async function bootstrap() {
  await preloadFonts();

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

bootstrap();
