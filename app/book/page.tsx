import type { Metadata } from 'next';
import Link from 'next/link';
import SectionLabel from '@/components/SectionLabel';
import { bookPreviewExcerpt, bookPreviewSections } from '@/lib/book-preview';

export const metadata: Metadata = {
  title: 'Explore the Book | The Principles of MESLO',
  description:
    'Browse the table of contents, read a short excerpt, and listen to the retail audio sample of The Principles of MESLO by David Molina.',
};

const retailSampleUrl =
  'https://davidmolina.s3.us-west-2.amazonaws.com/000+-+Retail+Audio+Sample+-+The+Principles+of+MESLO.mp3';

export default function BookPage() {
  return (
    <main className="bg-[#0f2432]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <SectionLabel>Inside the Book</SectionLabel>
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          The Principles of MESLO
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#d2dce4]">
          David Molina walks through how to estimate the full cost of a job, price for profit, and
          build back-office systems that help a team operate beyond the owner.
        </p>

        <section aria-labelledby="know-your-numbers-heading" className="mt-8 max-w-3xl">
          <h2 id="know-your-numbers-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            You Know Your Trade. But Do You Know Your Numbers?
          </h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-[#d2dce4]">
            <p>Being good at your trade and running a profitable business are two different things.</p>
            <p>
              Many talented contractors and entrepreneurs spend years mastering their craft, only to
              struggle with estimating, pricing, overhead, cash flow, and building a team that can
              operate without them.
            </p>
            <p>
              <em>The Principles of MESLO</em> bridges the gap between technical expertise and
              business ownership.
            </p>
            <p>
              Learn how to account for the true cost of delivering a product or service, protect your
              profit margins, make informed business decisions, and establish the operational systems
              necessary to build a sustainable enterprise.
            </p>
            <p>
              Whether you&apos;re starting your first business, growing an established company, or
              preparing for eventual retirement, understanding your numbers is fundamental to your
              success.
            </p>
            <p>
              <strong className="text-white">
                Don&apos;t just build a business. Build something that can operate beyond you.
              </strong>
            </p>
          </div>
        </section>

        <section aria-labelledby="retail-sample-heading" className="mt-6 max-w-xl">
          <SectionLabel>Free Audio Preview</SectionLabel>
          <h2 id="retail-sample-heading" className="scroll-mt-32 text-xl font-bold text-white">
            Listen Before You Buy
          </h2>
          <p className="mt-2 text-sm text-[#d2dce4]">Retail audio sample narrated by David Molina.</p>
          <audio
            controls
            preload="metadata"
            className="mt-3 w-full"
            aria-labelledby="retail-sample-heading"
          >
            <source src={retailSampleUrl} type="audio/mpeg" />
            Your browser does not support audio playback.
          </audio>
        </section>
        <Link
          href="/#where-to-buy-heading"
          className="mt-6 inline-block rounded-lg bg-[#b7d63d] px-4 py-2.5 text-sm font-semibold text-[#0f2432] transition hover:bg-[#caea4f]"
        >
          Buy the Book
        </Link>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-2">
          <section aria-labelledby="learn-heading">
            <SectionLabel>What You&apos;ll Learn</SectionLabel>
            <h2 id="learn-heading" className="text-2xl font-bold text-white">
              From Estimating to Enterprise Building
            </h2>
            <p className="mt-3 leading-7 text-[#d2dce4]">
              Inside <em>The Principles of MESLO</em>, you&apos;ll discover how to:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-6 text-[#d2dce4] marker:text-[#b7d63d]">
              <li>Calculate the true cost of delivering a product or service.</li>
              <li>Identify direct, indirect, and often overlooked business expenses.</li>
              <li>
                Account for materials, equipment, subcontractors, labor, insurance, bonding,
                overhead, profit, and taxes.
              </li>
              <li>Develop a disciplined approach to estimating and pricing strategy.</li>
              <li>Understand the difference between revenue and profitability.</li>
              <li>Prepare your business to pursue government contracting opportunities.</li>
              <li>Build modern back-office systems and operational processes.</li>
              <li>Delegate responsibilities and reduce dependence on the business owner.</li>
              <li>Build a sustainable enterprise with long-term value.</li>
            </ul>
            <p className="mt-4 leading-7 text-[#d2dce4]">
              These principles extend beyond estimating. They are foundational to becoming a more
              informed, disciplined, and strategic business owner.
            </p>
          </section>

          <section aria-labelledby="audience-heading">
            <SectionLabel>Who It&apos;s For</SectionLabel>
            <h2 id="audience-heading" className="text-2xl font-bold text-white">
              Written for People Who Build Businesses
            </h2>
            <p className="mt-3 leading-7 text-[#d2dce4]"><em>The Principles of MESLO</em> is for:</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-6 text-[#d2dce4] marker:text-[#b7d63d]">
              <li>General contractors and specialty trade professionals.</li>
              <li>Construction estimators and project managers.</li>
              <li>Federal government contractors.</li>
              <li>Manufacturers and service-based business owners.</li>
              <li>Entrepreneurs preparing to hire their first employees.</li>
              <li>Family-owned businesses preparing for the next generation.</li>
              <li>Business students and aspiring entrepreneurs.</li>
              <li>Established business owners looking to improve profitability and operational efficiency.</li>
            </ul>
            <p className="mt-4 leading-7 text-[#d2dce4]">
              Whether you&apos;re working in the field, managing a team, or leading an established
              company, the ability to understand costs and price profitably is a skill that can
              serve you throughout your entrepreneurial journey.
            </p>
          </section>
        </div>

        <section aria-labelledby="book-experience-heading" className="mt-10 max-w-3xl">
          <SectionLabel>Built from Experience</SectionLabel>
          <h2 id="book-experience-heading" className="text-2xl font-bold text-white">
            Built from Experience, Not Just Theory
          </h2>
          <div className="mt-4 space-y-4 leading-7 text-[#d2dce4]">
            <p>
              Written by entrepreneur, former U.S. Army Captain, and federal government contractor
              David Molina, <em>The Principles of MESLO</em> draws on firsthand experience in
              business ownership, government procurement, estimating, operational leadership, and
              building organizational systems.
            </p>
            <p>
              The book was developed to share practical business knowledge that is often acquired
              through years of experience, mentorship, costly mistakes, and lessons learned in the
              field.
            </p>
            <p>
              Its purpose is simple: to help the next generation of entrepreneurs become
              better-informed business owners.
            </p>
            <p>Because building a profitable business shouldn&apos;t require learning every lesson the hard way.</p>
          </div>
          <a
            href="https://davidcmolina.com/about/"
            className="mt-4 inline-block text-sm font-semibold text-[#b7d63d] underline-offset-4 hover:underline"
          >
            Meet the Author →
          </a>
        </section>

        <section aria-labelledby="methodology-heading" className="mt-10 max-w-3xl">
          <SectionLabel>The Methodology</SectionLabel>
          <h2 id="methodology-heading" className="text-2xl font-bold text-white">
            More Than an Estimate
          </h2>
          <p className="mt-3 leading-7 text-[#d2dce4]">
            MESLO connects direct costs, overhead, profit, and taxes with the systems a team
            needs to deliver the work.
          </p>
        </section>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section aria-labelledby="contents-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <SectionLabel>Table of Contents</SectionLabel>
            <h2 id="contents-heading" className="text-xl font-bold text-white">
              Explore the Principles
            </h2>
            <div className="mt-6 space-y-6">
              {bookPreviewSections.map((section) => (
                <section key={section.title}>
                  <h3 className="text-sm font-semibold text-[#64c4ff]">{section.title}</h3>
                  <ul className="mt-3 space-y-3 text-sm leading-6">
                    {section.chapters.map((chapter) => (
                      <li key={chapter.title}>
                        <p className="font-medium text-white">{chapter.title}</p>
                        {chapter.summary && <p className="text-[#d2dce4]">{chapter.summary}</p>}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section aria-labelledby="excerpt-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <h2 id="excerpt-heading" className="text-xl font-semibold text-white">
              Read an Excerpt
            </h2>
            <blockquote className="mt-4 space-y-3 text-sm leading-7 text-[#d2dce4]">
              {bookPreviewExcerpt.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
          </section>
        </div>

        <section aria-labelledby="direct-from-author-heading" className="mt-10 border-t border-white/10 pt-8">
          <SectionLabel>Direct from the Author</SectionLabel>
          <h2 id="direct-from-author-heading" className="text-2xl font-bold text-white">
            Invest in your entrepreneurial journey.
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#d2dce4]">
            A book you can read, highlight, reference, and return to throughout your business
            ownership journey.
          </p>
          <p className="mt-4 text-xl font-bold text-[#b7d63d]">$40 shipped</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 leading-6 text-[#d2dce4] marker:text-[#b7d63d]">
            <li>Personally signed by the author</li>
            <li>Paperback edition</li>
            <li>U.S. shipping included</li>
            <li>Order directly from the author</li>
          </ul>
          <Link
            href="/checkout"
            className="mt-4 inline-block rounded-lg bg-[#b7d63d] px-4 py-2.5 text-sm font-semibold text-[#0f2432] transition hover:bg-[#caea4f]"
          >
            Order Your Signed Copy →
          </Link>
          <p className="mt-2 text-sm text-[#a9bfd1]">Secure checkout powered by Stripe.</p>
        </section>
      </div>
    </main>
  );
}
