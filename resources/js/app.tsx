import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { ThemeProvider } from 'next-themes';
import { createRoot, hydrateRoot } from 'react-dom/client';

void createInertiaApp({
  serverHead: true,
  progress: {
    color: '#F53003',
  },
  setup({ el, App, props }) {
    const app = (
      <ThemeProvider
        attribute={['class', 'data-theme']}
        defaultTheme="system"
        enableSystem
      >
        <App {...props} />
      </ThemeProvider>
    );
    if (el) {
      if (el.hasAttribute('data-server-rendered')) {
        hydrateRoot(el, app);
      } else {
        createRoot(el).render(app);
      }
    }
    return app;
  },
});
