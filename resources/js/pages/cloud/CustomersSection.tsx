import { cloudSection } from './sections';

const section = cloudSection('customers');

type Quote = {
  segments: Array<string | { strong: string }>;
  name: string;
  handle: string;
  href: string;
  img: string;
};

const ROWS: Array<{ duration: string; reverse?: boolean; quotes: Quote[] }> = [
  {
    duration: '80s',
    quotes: [
      {
        segments: [
          'I have never seen a website accomplishing something so complicated, so fast, so simple, so beautifully.',
        ],
        name: 'Christoffer Hallas',
        handle: '@hicsfh',
        href: 'https://x.com/hicsfh',
        img: '/images/cloud/testimonials/christoffer-hallas.avif',
      },
      {
        segments: [
          { strong: 'Cloud' },
          " is amazing value if you just need a small server and a PostgreSQL DB. I only use $2 a month running my badge project. We've never had it this good.",
        ],
        name: 'Peter Fox',
        handle: '@peterfox',
        href: 'https://x.com/peterfox',
        img: '/images/cloud/testimonials/peter-fox.avif',
      },
      {
        segments: [
          'For my small project I needed all: DB, cache, storage, and WebSockets — and everything worked on the first try with single clicks.',
        ],
        name: 'Siim Kallari',
        handle: '@Humunuk',
        href: 'https://x.com/Humunuk',
        img: '/images/cloud/testimonials/siim-kallari.avif',
      },
      {
        segments: [
          'Setting up resources on ',
          { strong: 'Stealth Cloud' },
          ' is like playing Lego blocks, you can just connect things. We used to install Nginx and MySQL manually on a server and get permission denied.',
        ],
        name: 'Edwin Encomienda',
        handle: '@edwinencomienda',
        href: 'https://x.com/edwinencomienda',
        img: '/images/cloud/testimonials/edwin-encomienda.avif',
      },
      {
        segments: [
          { strong: 'Cloud' },
          " is absolutely goated. Smoothest infra DX I've ever experienced — everything I needed was right where it was supposed to be.",
        ],
        name: 'Wogan May',
        handle: '@WoganMay',
        href: 'https://x.com/WoganMay',
        img: '/images/cloud/testimonials/wogan-may.avif',
      },
      {
        segments: [
          'I was stuck on a pretty complex problem, and the ',
          { strong: 'Stealth Cloud' },
          ' support team went out of their way to deep dive into it with me. The bug was my own doing, but their tips helped me find it.',
        ],
        name: 'Mack Hankins',
        handle: '@mackhankins',
        href: 'https://x.com/mackhankins',
        img: '/images/cloud/testimonials/mack-hankins.avif',
      },
      {
        segments: [
          'Charging me $5 for my 0 user PHP apps? Yes, please, thank you very much. ‘Unlimited applications’ is a goated move from Stealth.',
        ],
        name: 'Michi Hoffmann',
        handle: '@cleptric',
        href: 'https://x.com/cleptric',
        img: '/images/cloud/testimonials/michi-hoffmann.avif',
      },
      {
        segments: [
          'Loving the new managed queues on ',
          { strong: 'Stealth Cloud' },
          '. Offloading the workload from the app server and allowing it to sleep is genius.',
        ],
        name: 'Andy Boulanger',
        handle: '@serverdog',
        href: 'https://x.com/serverdog',
        img: '/images/cloud/testimonials/andy-boulanger.avif',
      },
    ],
  },
  {
    duration: '90s',
    reverse: true,
    quotes: [
      {
        segments: [
          'The preview environments in ',
          { strong: 'Stealth Cloud' },
          ' have been amazing to work with. They work flawlessly, and with the fast hibernation, we barely pay for it even though we have over 15 preview environments.',
        ],
        name: 'Luis Dalmolin',
        handle: '@luisdalmolin',
        href: 'https://x.com/luisdalmolin',
        img: '/images/cloud/testimonials/luis-dalmolin.avif',
      },
      {
        segments: [
          'Just deployed an app using ',
          { strong: 'Stealth Cloud' },
          ' and OMG, the deployment experience was incredibly fast and painless.',
        ],
        name: 'gmfer',
        handle: '@gmfer',
        href: 'https://x.com/gmfer',
        img: '/images/cloud/testimonials/gmfer.avif',
      },
      {
        segments: [
          { strong: 'Stealth Cloud' },
          " is the closest thing to magic I've experienced in a hosting provider. It's really the Stealth of Cloud.",
        ],
        name: 'Emma De Silva',
        handle: '@EmmaDSCodes',
        href: 'https://x.com/EmmaDSCodes',
        img: '/images/cloud/testimonials/emma-de-silva.avif',
      },
      {
        segments: [
          'Just shipped a huge update to my Stealth learning platform, running smoothly on',
          ' ',
          { strong: 'Stealth Cloud' },
          '. Deploys, SSL, env vars — everything just works. No DevOps headaches.',
        ],
        name: 'Ludovic Guénet',
        handle: '@LudovicGuenet',
        href: 'https://x.com/LudovicGuenet',
        img: '/images/cloud/testimonials/ludovic-guenet.avif',
      },
      {
        segments: [
          'Any AI agent + Stealth. You can deploy this on ',
          { strong: 'Stealth Cloud' },
          ' in a few clicks.',
        ],
        name: 'Wilbur Powery',
        handle: '@wilburpowery',
        href: 'https://x.com/wilburpowery',
        img: '/images/cloud/testimonials/wilbur-powery.avif',
      },
      {
        segments: [
          'Showed my friend Stealth and ',
          { strong: 'Stealth Cloud' },
          ', and he was already deploying his first app in less than a month. He was shocked by how easy it is and how tight the ecosystem is.',
        ],
        name: 'Camilo Martinez',
        handle: '@cemart7',
        href: 'https://x.com/cemart7',
        img: '/images/cloud/testimonials/camilo-martinez.avif',
      },
      {
        segments: [
          'Stealth Boost + ',
          { strong: 'Stealth Cloud' },
          ' CLI + Stripe CLI. You can pretty much build a full product without seeing a line of code.',
        ],
        name: 'Adib Hanna',
        handle: '@adibhanna',
        href: 'https://x.com/adibhanna',
        img: '/images/cloud/testimonials/adib-hanna.avif',
      },
      {
        segments: [
          "I've switched all personal projects from DigitalOcean and love ",
          { strong: 'Stealth Cloud' },
          '!',
        ],
        name: 'Charles Moore',
        handle: '@charlesmooredev',
        href: 'https://x.com/charlesmooredev',
        img: '/images/cloud/testimonials/charles-moore.avif',
      },
      {
        segments: [
          { strong: 'Stealth Cloud' },
          ' just keeps getting better. Having web analytics directly in the dashboard is a really nice addition. Requests, visits, views, top pages, status codes — all in one place. No extra analytics setup needed.',
        ],
        name: 'Ludovic Guénet',
        handle: '@LudovicGuenet',
        href: 'https://x.com/LudovicGuenet',
        img: '/images/cloud/testimonials/ludovic-guenet.avif',
      },
    ],
  },
];

function QuoteItem({ quote }: { quote: Quote }) {
  return (
    <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
      <figure className="contents">
        <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
          <p>
            {'“'}
            {quote.segments.map((segment, i) =>
              typeof segment === 'string' ? (
                segment
              ) : (
                <strong key={i}>{segment.strong}</strong>
              ),
            )}
            {'”'}
          </p>
        </blockquote>
        <figcaption className="flex items-center gap-3 text-sm/5">
          <img
            src={quote.img}
            alt=""
            loading="lazy"
            className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
          />
          <div className="min-w-0">
            <p className="font-medium text-ink">{quote.name}</p>
            <a
              href={quote.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
            >
              {quote.handle}
            </a>
          </div>
        </figcaption>
      </figure>
    </li>
  );
}

export function CustomersSection() {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-0 lg:pb-0 xl:[--minimal-gutter:2.5rem]"
    >
      <div className="flex flex-col gap-6">
        <div className="flex max-w-[48rem] flex-col gap-2">
          <h2
            id={`${section.id}-title`}
            className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink"
          >
            <span className="">
              {'See what thousands of developers have to say.'}
            </span>
          </h2>
        </div>
      </div>
      <div className="@container flex flex-col divide-y overflow-hidden border-t border-rule divide-rule -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)">
        {ROWS.map((row) => (
          <div key={row.duration} className="group/marquee flex w-full">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                role="list"
                {...(copy === 1 ? { 'aria-hidden': true } : {})}
                className={
                  'flex w-max shrink-0 group-hover/marquee:[animation-play-state:paused] motion-safe:animate-[quote-marquee_linear_infinite] motion-safe:will-change-transform' +
                  (row.reverse
                    ? ' motion-safe:[animation-direction:reverse]'
                    : '') +
                  (copy === 1 ? ' motion-reduce:hidden' : '')
                }
                style={
                  { animationDuration: row.duration } as React.CSSProperties
                }
              >
                {row.quotes.map((quote, i) => (
                  <QuoteItem key={`${i}-${quote.href}`} quote={quote} />
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
