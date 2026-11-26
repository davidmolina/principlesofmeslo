import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionLabel from '@/components/SectionLabel';
import { masterTakeoffEnabled } from '@/lib/master-takeoff-availability';

export const metadata: Metadata = {
  title: 'Master Takeoff | The Principles of MESLO',
  description:
    'Organize scope, quantities, costs, and pricing with the MESLO Master Takeoff, available as a digital download or bundled with a signed paperback.',
};

const costCategories = [
  'Materials',
  'Equipment',
  'Subcontractors',
  'Labor',
  'Other Costs',
  'Insurance and Bonding',
  'Overhead',
  'Profit',
  'Taxes',
];

const takeoffFeatures = [
  'Digital estimating tool',
  'MESLO methodology',
  'Digital delivery',
];

const bundleFeatures = [
  'Master Takeoff digital license',
  'Personally signed paperback',
  'U.S. shipping included',
];

const primaryButton =
  'inline-flex min-h-12 items-center justify-center rounded-xl bg-[#b7d63d] px-4 py-3 text-center text-sm font-bold text-[#0f2432] transition hover:bg-[#caea4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7d63d]';

function getCheckoutUrl(value?: string) {
  const url = value?.trim();
  return url?.startsWith('https://') ? url : undefined;
}

function PurchaseOptions({
  id,
  takeoffCheckout,
  bundleCheckout,
}: {
  id: string;
  takeoffCheckout?: string;
  bundleCheckout?: string;
}) {
  const offers = [
    {
      id: `${id}-download`,
      name: 'Master Takeoff',
      price: '$99',
      detail: 'One-time purchase',
      features: takeoffFeatures,
      cta: 'Get the Download',
      href: takeoffCheckout,
    },
    {
      id: `${id}-bundle`,
      name: 'MESLO Bundle',
      price: '$129.99',
      originalPrice: '$139',
      detail: 'Save $9.01',
      features: bundleFeatures,
      cta: 'Get the Bundle',
      href: bundleCheckout,
    },
  ];

  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#b7d63d] sm:text-sm">
        Choose Your MESLO Experience
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {offers.map((offer) => (
          <article
            key={offer.id}
            id={offer.id}
            aria-labelledby={`${offer.id}-heading`}
            className={`flex scroll-mt-32 flex-col rounded-2xl border p-5 sm:p-7 ${offer.originalPrice ? 'border-[#b7d63d]/40 bg-[#b7d63d]/5' : 'border-white/10 bg-white/[0.04]'}`}
          >
            <h3 id={`${offer.id}-heading`} className="text-xl font-bold text-white">
              {offer.name}
            </h3>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {offer.originalPrice && (
                <s className="text-base text-[#a9bfd1]">
                  <span className="sr-only">Regular price </span>{offer.originalPrice}
                </s>
              )}
              <strong className="text-4xl tracking-tight text-white">{offer.price}</strong>
            </p>
            <p className={`mt-1 text-sm ${offer.originalPrice ? 'font-semibold text-[#b7d63d]' : 'text-[#d2dce4]'}`}>
              {offer.detail}
            </p>
            <ul className="mt-4 flex-1 list-disc space-y-2 pl-5 text-sm leading-6 text-[#d2dce4] marker:text-[#b7d63d]">
              {offer.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            {offer.href ? (
              <a href={offer.href} className={`mt-5 w-full ${primaryButton}`}>
                {offer.cta}
              </a>
            ) : (
              <div className="mt-5">
                <button
                  type="button"
                  disabled
                  className="min-h-12 w-full cursor-not-allowed rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-[#d2dce4]"
                >
                  {offer.cta}
                </button>
                <p className="mt-2 text-sm text-[#a9bfd1]">Checkout is currently unavailable.</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default function MasterTakeoffPage() {
  if (!masterTakeoffEnabled) notFound();

  const takeoffCheckout = getCheckoutUrl(process.env.MASTER_TAKEOFF_CHECKOUT_URL);
  const bundleCheckout = getCheckoutUrl(process.env.MESLO_BUNDLE_CHECKOUT_URL);

  return (
    <main className="bg-[#0f2432] text-[#ecf3f8]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-3xl">
          <SectionLabel>The MESLO Estimating Tool</SectionLabel>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Master Takeoff
          </h1>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Stop guessing. Start estimating with discipline.
          </h2>
          <div className="mt-4 space-y-3 leading-7 text-[#d2dce4]">
            <p>
              Bring your quantities, scope, costs, pricing strategy, and profit objectives together
              in one organized estimating document.
            </p>
            <p>
              Developed around the methodology presented in <em>The Principles of MESLO</em>, the
              Master Takeoff helps contractors and business owners transition from fragmented
              estimates to a structured, repeatable estimating process.
            </p>
          </div>
          <p className="mt-5 text-lg font-bold text-white">$99 · Digital Download</p>
          <a href={takeoffCheckout ?? '#purchase-options-download'} className={`mt-4 ${primaryButton}`}>
            GET THE MASTER TAKEOFF →
          </a>
        </div>

        <div className="mt-8">
          <PurchaseOptions
            id="purchase-options"
            takeoffCheckout={takeoffCheckout}
            bundleCheckout={bundleCheckout}
          />
        </div>

        <section aria-labelledby="workbook-preview-heading" className="mt-12 border-t border-white/10 pt-8">
          <SectionLabel>Workbook Preview</SectionLabel>
          <h2 id="workbook-preview-heading" className="text-2xl font-bold text-white">
            See the Master Takeoff in Use
          </h2>
          <div className="mt-5 grid items-start gap-4 lg:grid-cols-[3fr_2fr]">
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <a
                href="/images/master-takeoff/workbook-preview.png"
                target="_blank"
                rel="noopener"
                className="block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#b7d63d]"
                aria-label="Open the full-size redacted workbook preview in a new tab"
              >
                <Image
                  src="/images/master-takeoff/workbook-preview.png"
                  alt="Redacted Master Takeoff showing the cost categories and final bid summary."
                  width={2940}
                  height={1912}
                  unoptimized
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="px-4 py-3 text-sm text-[#d2dce4]">
                Redacted project estimate and bid summary
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <a
                href="/images/master-takeoff/cost-columns.jpg"
                target="_blank"
                rel="noopener"
                className="block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#b7d63d]"
                aria-label="Open the full-size cost columns close-up in a new tab"
              >
                <Image
                  src="/images/master-takeoff/cost-columns.jpg"
                  alt="Workbook close-up showing descriptions, quantities, unit costs, extended costs, subtotals, and notes."
                  width={2014}
                  height={486}
                  sizes="(min-width: 1152px) 420px, (min-width: 1024px) 38vw, 95vw"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="px-4 py-3 text-sm text-[#d2dce4]">
                Line-item quantities, costs, and notes
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-2">
          <section aria-labelledby="formula-heading">
            <SectionLabel>From Principle to Practice</SectionLabel>
            <h2 id="formula-heading" className="text-2xl font-bold text-white">
              Put the MESLO Formula to Work
            </h2>
            <p className="mt-3 leading-7 text-[#d2dce4]">
              The Master Takeoff provides a centralized working document for organizing the full
              cost of a project:
            </p>
            <ul className="mt-4 grid list-disc grid-cols-2 gap-x-5 gap-y-2 pl-5 text-sm leading-6 text-[#d2dce4] marker:text-[#b7d63d]">
              {costCategories.map((category) => <li key={category}>{category}</li>)}
            </ul>
            <p className="mt-4 leading-7 text-[#d2dce4]">
              Understand what goes into your estimate before submitting a price to your customer.
            </p>
          </section>

          <section aria-labelledby="confidence-heading">
            <SectionLabel>Estimate with Confidence</SectionLabel>
            <h2 id="confidence-heading" className="text-2xl font-bold text-white">
              Know What Your Work Really Costs
            </h2>
            <div className="mt-3 space-y-3 leading-7 text-[#d2dce4]">
              <p>
                An overlooked expense, incomplete scope, or underestimated labor requirement can
                erode your profit before a project even begins.
              </p>
              <p>
                The Master Takeoff helps you organize project costs, document assumptions, review
                pricing decisions, and establish a clearer handoff from estimating to operations.
              </p>
              <p>Build a repeatable process rather than starting from scratch with every estimate.</p>
            </div>
          </section>
        </div>

        <section aria-labelledby="audience-heading" className="mt-10 max-w-3xl">
          <SectionLabel>Built for Business Owners</SectionLabel>
          <h2 id="audience-heading" className="text-2xl font-bold text-white">
            A Practical Tool for People Who Build
          </h2>
          <p className="mt-3 leading-7 text-[#d2dce4]">
            Designed for general contractors, specialty trade professionals, estimators, project
            managers, federal government contractors, and service-based business owners who want a
            more disciplined approach to estimating and pricing.
          </p>
        </section>

        <section aria-labelledby="bundle-heading" className="mt-12 max-w-3xl border-t border-white/10 pt-8">
          <SectionLabel>The Complete MESLO Experience</SectionLabel>
          <h2 id="bundle-heading" className="text-2xl font-bold text-white">
            Learn the Principles. Put Them to Work.
          </h2>
          <div className="mt-3 space-y-3 leading-7 text-[#d2dce4]">
            <p>
              Pair the Master Takeoff with a personally signed copy of{' '}
              <Link href="/book" className="underline underline-offset-4 hover:text-white">
                <em>The Principles of MESLO: The Art &amp; Science of an Estimate</em>
              </Link>.
            </p>
            <p>Learn the methodology behind the numbers, then apply it to your own business.</p>
          </div>
          <p className="mt-5 text-lg font-bold text-white">The MESLO Estimating Bundle — $129.99</p>
          <p className="mt-3 font-semibold text-white">Includes:</p>
          <ul className="mt-2 list-disc space-y-2 pl-5 leading-6 text-[#d2dce4] marker:text-[#b7d63d]">
            <li>Personally signed paperback</li>
            <li>Master Takeoff digital license</li>
            <li>Digital delivery following purchase</li>
            <li>Paperback shipped directly to you</li>
          </ul>
          <a href={bundleCheckout ?? '#final-purchase-options-bundle'} className={`mt-5 ${primaryButton}`}>
            GET THE MESLO ESTIMATING BUNDLE →
          </a>
        </section>

        <div className="mt-8">
          <PurchaseOptions
            id="final-purchase-options"
            takeoffCheckout={takeoffCheckout}
            bundleCheckout={bundleCheckout}
          />
        </div>

        <p className="mt-8 text-center font-semibold text-white">
          Know your numbers. Price for profit. Build beyond yourself.
        </p>
      </div>
    </main>
  );
}
