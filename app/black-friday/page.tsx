import type { Metadata } from 'next';
import Image from 'next/image';
import SectionLabel from '@/components/SectionLabel';
import { getOfferStatus } from './offer';

export const metadata: Metadata = {
  title: 'Black Friday Exclusive | The Principles of MESLO',
  description: 'Two personally signed paperbacks of The Principles of MESLO for $40 with U.S. shipping included on November 27, 2026.',
};

export const dynamic = 'force-dynamic';

const checkoutMessages = {
  upcoming: 'Ordering opens November 27 at 12:01 AM Pacific Time.',
  ended: 'This Black Friday offer has ended.',
};

function OfferButton({ open, label }: { open: boolean; label: string }) {
  const className =
    'inline-flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-bold tracking-wide sm:w-auto sm:px-6';

  return open ? (
    // Use document navigation so the checkout handler can redirect straight to Stripe.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/black-friday/checkout"
      className={`${className} bg-[#b7d63d] text-[#0f2432] transition hover:bg-[#caea4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7d63d]`}
    >
      {label}
    </a>
  ) : (
    <button
      type="button"
      disabled
      className={`${className} cursor-not-allowed bg-white/10 text-[#d2dce4]`}
    >
      {label}
    </button>
  );
}

export default function BlackFridayPage() {
  const offerStatus = getOfferStatus();
  const checkoutMessage = offerStatus === 'open' ? null : checkoutMessages[offerStatus];

  return (
    <main className="bg-[#0f2432] text-[#ecf3f8]">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(183,214,61,0.13),transparent_55%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-9 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10 lg:py-18">
          <div>
            <SectionLabel>Black Friday Exclusive · One Day Only</SectionLabel>
            <h1 className="mt-4 text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
              Invest in Yourself. Invest in Someone Else.
            </h1>
            <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
              Buy One Signed Copy. Get Another FREE.
            </h2>
            <div className="mt-4 max-w-2xl space-y-3 leading-7 text-[#d2dce4]">
              <p>
                The most valuable tools in business aren&apos;t always the ones you carry to the
                jobsite. Sometimes, they&apos;re the principles that guide your decisions.
              </p>
              <p>
                <em>The Principles of MESLO</em> teaches entrepreneurs how to understand their costs,
                estimate accurately, price for profit, and build sustainable businesses.
              </p>
              <p>
                This Black Friday, purchase one personally signed paperback and receive a second
                signed copy free.
              </p>
              <p>Keep one for yourself. Give the other to:</p>
              <ul className="grid list-disc gap-x-6 gap-y-1 pl-5 marker:text-[#b7d63d] sm:grid-cols-2">
                <li>Your business partner.</li>
                <li>Your estimator or project manager.</li>
                <li>Your son or daughter preparing to start a business.</li>
                <li>A fellow contractor or entrepreneur.</li>
                <li>Someone you mentor.</li>
                <li>The next generation of business owners.</li>
              </ul>
            </div>
            <p className="mt-5 text-xl font-bold text-white">
              Two Signed Paperbacks. <span className="text-[#b7d63d]">$40 Shipped.</span>
            </p>
            <p className="mt-2 leading-7 text-[#d2dce4]">
              One purchase. Two books. An opportunity to share practical business knowledge.
            </p>
            <div className="mt-4">
              <OfferButton open={offerStatus === 'open'} label="CLAIM YOUR BLACK FRIDAY OFFER →" />
              {checkoutMessage && <p className="mt-2 text-sm text-[#b9cbd8]">{checkoutMessage}</p>}
            </div>
          </div>

          <div aria-hidden="true" className="mx-auto flex w-full max-w-md items-center justify-center gap-2 sm:gap-4">
            <Image
              src="/meslo-book-angled.png"
              alt=""
              width={900}
              height={1400}
              sizes="(min-width: 1024px) 200px, 35vw"
              className="h-auto w-[42%] object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.4)]"
            />
            <span className="shrink-0 text-2xl font-semibold text-[#b7d63d] sm:text-3xl">+</span>
            <Image
              src="/meslo-book-angled.png"
              alt=""
              width={900}
              height={1400}
              sizes="(min-width: 1024px) 200px, 35vw"
              className="h-auto w-[42%] object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:px-8 sm:py-12 md:grid-cols-2">
        <section aria-labelledby="gift-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
          <h2 id="gift-heading" className="text-2xl font-bold text-white">
            Give the Gift of Entrepreneurship
          </h2>
          <div className="mt-4 space-y-3 leading-7 text-[#d2dce4]">
            <p>Tools wear out. Equipment depreciates. Knowledge can serve you for a lifetime.</p>
            <p>
              This holiday season, give someone the opportunity to better understand the business
              they&apos;re building.
            </p>
            <p className="font-semibold text-white">
              Know your numbers. Price for profit. Build beyond yourself.
            </p>
          </div>
        </section>

        <section aria-labelledby="offer-window-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
          <SectionLabel>One Day Only</SectionLabel>
          <h2 id="offer-window-heading" className="text-2xl font-bold text-white">
            Two Books. One Investment.
          </h2>
          <p className="mt-4 leading-7 text-[#d2dce4]">
            <time dateTime="2026-11-27">Friday, November 27, 2026</time>
            <br />
            12:01 AM – 11:59 PM Pacific Time
          </p>
          <div className="mt-5">
            <OfferButton open={offerStatus === 'open'} label="ORDER YOUR TWO SIGNED COPIES →" />
            {checkoutMessage && <p className="mt-2 text-sm text-[#b9cbd8]">{checkoutMessage}</p>}
          </div>
          <p className="mt-4 text-sm leading-6 text-[#b9cbd8]">
            <em>
              U.S. shipping included. Both copies shipped to one address. While supplies last.
            </em>
          </p>
        </section>
      </div>
    </main>
  );
}
