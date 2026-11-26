import type { Metadata } from 'next';
import Link from 'next/link';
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
        <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Inside The Principles of MESLO
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#d2dce4]">
          David Molina walks through how to estimate the full cost of a job, price for profit, and
          build back-office systems that help a team operate beyond the owner.
        </p>
        <section aria-labelledby="retail-sample-heading" className="mt-6 max-w-xl">
          <h2 id="retail-sample-heading" className="scroll-mt-32 text-xl font-semibold text-white">
            Retail Audio Sample
          </h2>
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

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section aria-labelledby="contents-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <h2 id="contents-heading" className="text-xl font-semibold text-white">
              Table of Contents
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
      </div>
    </main>
  );
}
