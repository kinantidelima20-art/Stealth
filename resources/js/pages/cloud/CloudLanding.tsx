import { Head } from '@inertiajs/react';
import { useTheme } from 'next-themes';
import { useEffect, useLayoutEffect, useState } from 'react';

import { AnnouncementBar } from './AnnouncementBar';
import { CustomersSection } from './CustomersSection';
import { DeploySection } from './DeploySection';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { FrameworksSection } from './FrameworksSection';
import { GetStartedSection } from './GetStartedSection';
import { Header } from './Header';
import { Hero } from './Hero';
import { OnThisPage } from './OnThisPage';
import { PrivateCloudSection } from './PrivateCloudSection';
import { PricingSection } from './PricingSection';
import { RunSection } from './RunSection';
import { ScaleSection } from './ScaleSection';

const BODY_CLASSES = [
    'bg-surface',
    'font-sans',
    'text-neutral-900',
    'antialiased',
    'dark:text-neutral-100',
    '[--cloud-content-padding:1.5rem]',
    'md:[--cloud-content-padding:3rem]',
    'lg:[--cloud-content-padding:4rem]',
    '[--cloud-content-padding-r:var(--cloud-content-padding)]',
    'lg:[--cloud-content-padding-r:2.5rem]',
    '[--laravel-content-padding:1.5rem]',
    'md:[--laravel-content-padding:3rem]',
    'lg:[--laravel-content-padding:4rem]',
    '[--minimal-gutter:2rem]',
] as const;

export default function CloudLanding() {
    const [showAnnouncement, setShowAnnouncement] = useState(true);
    const { resolvedTheme, setTheme } = useTheme();

    useLayoutEffect(() => {
        setTheme('system');
    }, [setTheme]);

    useLayoutEffect(() => {
        if (resolvedTheme) {
            document.documentElement.setAttribute('data-theme', resolvedTheme);
            document.documentElement.setAttribute('color-theme', resolvedTheme);
        }
    }, [resolvedTheme]);

    useEffect(() => {
        document.body.classList.add(...BODY_CLASSES);
        document.body.setAttribute('data-palette', 'slate');
        return () => {
            document.body.classList.remove(...BODY_CLASSES);
            document.body.removeAttribute('data-palette');
        };
    }, []);

    return (
        <>
            <Head title="Managed Laravel, Rust, Rails & Python hosting | Laravel Cloud">
                <meta name="color-scheme" content="light dark" />
                <meta name="theme-color" content="#00001e" />
                <meta
                    name="description"
                    content="Laravel Cloud runs Laravel, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with databases, workers, and scaling for each."
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Laravel" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:url" content="https://nazxf.my.id/" />
                <meta property="og:title" content="Managed Laravel, Rust, Rails & Python hosting | Laravel Cloud" />
                <meta
                    property="og:description"
                    content="Laravel Cloud runs Laravel, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with databases, workers, and scaling for each."
                />
                <meta property="og:image" content="https://nazxf.my.id/images/cloud/og/cloud.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@laravel" />
                <meta property="twitter:url" content="https://nazxf.my.id/" />
                <meta
                    property="twitter:title"
                    content="Managed Laravel, Rust, Rails & Python hosting | Laravel Cloud"
                />
                <meta
                    property="twitter:description"
                    content="Laravel Cloud runs Laravel, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with databases, workers, and scaling for each."
                />
                <meta property="twitter:image" content="https://nazxf.my.id/images/cloud/og/cloud.png" />
                <link rel="canonical" href="https://nazxf.my.id/" />
                <link
                    rel="preload"
                    href="/fonts/cloud/TimelessSans-Regular-jBootILQ.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
                <link
                    rel="preload"
                    href="/fonts/cloud/TimelessSans-Medium-B9ojBKWm.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
                <link rel="icon" type="image/svg+xml" href="/images/cloud/favicon.svg" />
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="/images/cloud/favicon.svg"
                    media="(prefers-color-scheme: light)"
                />
                <link
                    rel="apple-touch-icon"
                    sizes="180x180"
                    href="/images/cloud/apple-touch-icon-light.png"
                    media="(prefers-color-scheme: light)"
                />
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="/images/cloud/favicon-dark.svg"
                    media="(prefers-color-scheme: dark)"
                />
                <link
                    rel="apple-touch-icon"
                    sizes="180x180"
                    href="/images/cloud/apple-touch-icon-dark.png"
                    media="(prefers-color-scheme: dark)"
                />
            </Head>

            <div
                data-palette="slate"
                className="flex min-h-svh flex-col bg-surface font-sans antialiased dark:[--color-laravel-red:var(--color-laravel-red-dark-9)] text-ink"
            >
                {showAnnouncement && <AnnouncementBar onDismiss={() => setShowAnnouncement(false)} />}
                <Header />
                <div className="lg:px-16 flex flex-1 flex-col">
                    <div className="mx-auto w-full max-w-screen-xl border-rule lg:border-x flex flex-1 flex-col">
                        <div className="flex-1 has-[>[data-fill-height]]:flex has-[>[data-fill-height]]:flex-col">
                            <Hero />
                            <div className="border-t xl:grid border-rule xl:grid-cols-[213px_minmax(0,1fr)]">
                                <OnThisPage />
                                <main className="min-w-0 [&>section]:scroll-mt-[calc(4rem-1px)] [&>section:first-child]:border-t-0 xl:[--minimal-gutter:2.5rem]">
                                    <FrameworksSection />
                                    <DeploySection />
                                    <RunSection />
                                    <ScaleSection />
                                </main>
                            </div>
                            <PrivateCloudSection />
                            <div className="[&>section]:scroll-mt-[calc(4rem-1px)]">
                                <PricingSection />
                                <CustomersSection />
                                <FaqSection />
                                <GetStartedSection />
                            </div>
                        </div>
                        <Footer />
                    </div>
                </div>
            </div>
        </>
    );
}
