import { Head } from '@inertiajs/react';
import { useTheme } from 'next-themes';
import { useLayoutEffect, useState } from 'react';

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
import {
  CLOUD_CONTENTS,
  CLOUD_SECTIONS,
  type CloudSectionId,
} from './sections';

// Rendered in the server-side markup so the first paint already has the
// content gutters; setting these on <body> after hydration caused a visible
// layout jump on mobile (content went edge-to-edge without side padding).
const LAYOUT_CLASSES = [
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

const SECTION_COMPONENTS: Record<CloudSectionId, () => React.JSX.Element> = {
  frameworks: FrameworksSection,
  deploy: DeploySection,
  run: RunSection,
  scale: ScaleSection,
  'private-cloud': PrivateCloudSection,
  pricing: PricingSection,
  customers: CustomersSection,
  faq: FaqSection,
  'get-started': GetStartedSection,
};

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

  return (
    <>
      <Head title="Managed Stealth, Rust, Rails & Python hosting | Stealth Cloud">
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#00001e" />
        <meta
          name="description"
          content="Stealth Cloud runs Stealth, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with databases, workers, and scaling for each."
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Stealth" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:url" content="https://nazxf.my.id/" />
        <meta
          property="og:title"
          content="Managed Stealth, Rust, Rails & Python hosting | Stealth Cloud"
        />
        <meta
          property="og:description"
          content="Stealth Cloud runs Stealth, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with databases, workers, and scaling for each."
        />
        <meta
          property="og:image"
          content="https://nazxf.my.id/images/cloud/og/cloud.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@laravel" />
        <meta property="twitter:url" content="https://nazxf.my.id/" />
        <meta
          property="twitter:title"
          content="Managed Stealth, Rust, Rails & Python hosting | Stealth Cloud"
        />
        <meta
          property="twitter:description"
          content="Stealth Cloud runs Stealth, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with databases, workers, and scaling for each."
        />
        <meta
          property="twitter:image"
          content="https://nazxf.my.id/images/cloud/og/cloud.png"
        />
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
        <link
          rel="icon"
          type="image/svg+xml"
          href="/images/cloud/favicon.svg"
        />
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
        className={`${LAYOUT_CLASSES.join(' ')} flex min-h-svh flex-col bg-surface font-sans antialiased dark:[--color-laravel-red:var(--color-laravel-red-dark-9)] text-ink`}
      >
        {showAnnouncement && (
          <AnnouncementBar onDismiss={() => setShowAnnouncement(false)} />
        )}
        <Header />
        <div className="lg:px-16 flex flex-1 flex-col">
          <div className="mx-auto w-full max-w-screen-xl border-rule lg:border-x flex flex-1 flex-col">
            <div className="flex-1 has-[>[data-fill-height]]:flex has-[>[data-fill-height]]:flex-col">
              <Hero />
              <div className="border-t xl:grid border-rule xl:grid-cols-[213px_minmax(0,1fr)]">
                <OnThisPage />
                <main className="min-w-0 [&>section]:scroll-mt-[calc(4rem-1px)] [&>section:first-child]:border-t-0 xl:[--minimal-gutter:2.5rem]">
                  {CLOUD_CONTENTS.map((section) => {
                    const Section = SECTION_COMPONENTS[section.id];
                    return <Section key={section.id} />;
                  })}
                </main>
              </div>
              {CLOUD_SECTIONS.filter(
                (section) => section.id === 'private-cloud',
              ).map((section) => {
                const Section = SECTION_COMPONENTS[section.id];
                return <Section key={section.id} />;
              })}
              <div className="[&>section]:scroll-mt-[calc(4rem-1px)]">
                {CLOUD_SECTIONS.filter(
                  (section) =>
                    !section.contents && section.id !== 'private-cloud',
                ).map((section) => {
                  const Section = SECTION_COMPONENTS[section.id];
                  return <Section key={section.id} />;
                })}
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
}
