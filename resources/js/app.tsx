import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { ThemeProvider } from 'next-themes';
import { createRoot, hydrateRoot } from 'react-dom/client';

import { Toaster } from '@/components/ui/sonner';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#F53003',
    },
    setup({ el, App, props }) {
        const initialComponent = (props as { initialPage?: { component?: string } }).initialPage?.component;
        const app = (
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                <App {...props} />
                {initialComponent !== 'Welcome' && <Toaster position="top-center" richColors />}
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
