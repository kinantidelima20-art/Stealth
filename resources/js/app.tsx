import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { ThemeProvider } from 'next-themes';
import { createRoot } from 'react-dom/client';

import { Toaster } from '@/components/ui/sonner';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#F53003',
    },
    setup({ el, App, props }) {
        if (el) {
            const initialComponent = (props as { initialPage?: { component?: string } }).initialPage?.component;
            createRoot(el).render(
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                    <App {...props} />
                    {initialComponent !== 'Welcome' && <Toaster position="top-center" richColors />}
                </ThemeProvider>,
            );
        }
    },
});
