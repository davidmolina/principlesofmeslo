import Image from 'next/image';
import Link from 'next/link';
import LandingHeader from '@/components/LandingHeader';
import SectionLabel from '@/components/SectionLabel';

export default function MesloHomepagePrototype() {
  const amazonUrl =
    'https://www.amazon.com/Principles-MESLO-Art-Science-Estimate/dp/B0HLMLCSYQ/ref=sr_1_1?crid=2Z7UYG16I6TQK&dib=eyJ2IjoiMSJ9.gMHYh-gaUhHUVzDcWoQVhbTPlgMlTv--jvMckL8H1gcJW0kxhVozCP37_9eWbcnzuGPBF7qGvPbAxHIZLiT_nLESbJ4KIyoQaHTiwpb35Fsx0iGjeyZp6yQRPl23Q1gc---1nDSQma5Ejda6ay3nsLOCmTT0UO-4N9gmgoriEcrXZ0N633YzCFB6iB6fEKtjDllg27yt7zy9GPiH5hNDMziGSFymRZweiOT8F7D_M8o.loU3xR8mvN982uz1v4dRUG3A6naD2Vp94HpZIQYW5EQ&dib_tag=se&keywords=The+Principles+of+MESLO&qid=1791176104&sprefix=the+principles+of+meslo%2Caps%2C199&sr=8-1';
  const kindleUrl =
    'https://www.amazon.com/Principles-MESLO-Science-Estimate-Book-ebook/dp/B0HLMW7HLX/ref=tmm_kin_swatch_0?_encoding=UTF8&dib_tag=se&dib=eyJ2IjoiMSJ9.gMHYh-gaUhHUVzDcWoQVhbTPlgMlTv--jvMckL8H1gcJW0kxhVozCP37_9eWbcnzuGPBF7qGvPbAxHIZLiT_nLESbJ4KIyoQaHTiwpb35Fsx0iGjeyZp6yQRPl23Q1gc---1nDSQma5Ejda6ay3nsLOCmTT0UO-4N9gmgoriEcrXZ0N633YzCFB6iB6fEKtjDllg27yt7zy9GPiH5hNDMziGSFymRZweiOT8F7D_M8o.loU3xR8mvN982uz1v4dRUG3A6naD2Vp94HpZIQYW5EQ&qid=1791176104&sr=8-1';
  const spotifyAudiobookUrl =
    'https://open.spotify.com/show/1jAWxtaNc0Mb3526y5lF8k?si=c43b07b167c44bd0';
  const audibleAudiobookUrl = 'https://www.amazon.com/dp/B0HMY63TP2';
  const prefaceAudioUrl =
    'https://davidmolina.s3.us-west-2.amazonaws.com/005+-+Preface+-+The+Principles+of+MESLO.mp3';
  const barnesNobleHardcoverUrl =
    'https://www.barnesandnoble.com/w/the-principles-of-meslo-david-molina/1151585871?ean=9798900711706';
  const walmartHardcoverUrl =
    'https://www.walmart.com/ip/Meslo-The-Principles-of-MESLO-The-Art-Science-of-an-Estimate-Book-1-Hardcover-9798900711706/21086372550?classType=REGULAR&athbdg=L2005&from=/search';

  return (
    <div className="bg-[#0f2432] text-neutral-100">
      <Link
        href="/black-friday"
        className="block bg-[#b7d63d] px-4 py-2.5 text-center text-sm font-semibold leading-5 text-[#0f2432] transition hover:bg-[#caea4f] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0f2432] sm:px-6"
      >
        BLACK FRIDAY EXCLUSIVE — Buy One Signed Copy, Get Another FREE. $40 Shipped. One Day
        Only. <span className="whitespace-nowrap underline underline-offset-2">Shop Now →</span>
      </Link>
      <LandingHeader />

      <main>
        <section className="relative min-h-[calc(100svh-73px)] overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(183,214,61,0.2),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(100,196,255,0.15),transparent_30%)]" />
          <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl gap-8 px-4 py-6 max-[374px]:py-4 sm:px-6 sm:py-8 md:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.9fr)] md:items-center md:py-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(380px,1fr)] lg:gap-12 lg:px-8 xl:gap-14">
            <div className="relative z-10">
              <div className="mb-3 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.625rem] uppercase tracking-[0.12em] text-neutral-300 sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-xs sm:tracking-[0.18em]">
                Product Pricing Strategy • Service Pricing Strategy
              </div>

              <h1 className="max-w-4xl text-[2rem] font-semibold leading-[1.05] tracking-tight text-white max-[374px]:text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]">
                Know your numbers. Price for profit.{' '}
                <span className="text-[#b7d63d]">Build beyond yourself.</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-5 text-[#c6d4dd] sm:mt-4 sm:text-base sm:leading-6 md:text-lg md:leading-7">
                From modern estimating and pricing strategy to back-office systems, MESLO is a
                practical framework for knowing your numbers, pricing profitably, and building a
                business that can operate beyond the owner.
              </p>

              <section aria-labelledby="where-to-buy-heading" className="mt-5 max-w-2xl">
                <h2
                  id="where-to-buy-heading"
                  className="mb-3 scroll-mt-32 text-sm font-semibold uppercase tracking-widest text-[#b7d63d]"
                >
                  Get the Book
                </h2>
                <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
                  <a
                    href={amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy The Principles of MESLO paperback on Amazon"
                    className="flex h-12 min-w-0 items-center justify-center rounded-lg border border-white/15 bg-white px-2.5 text-[#111820] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-[#ff9900]/80 hover:bg-[#fffaf0] sm:h-14 sm:px-4 md:h-16"
                  >
                    <AmazonLogo />
                  </a>
                  <a
                    href={kindleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy The Principles of MESLO Kindle eBook on Amazon"
                    className="flex h-12 min-w-0 items-center justify-center rounded-lg border border-white/15 bg-white px-2.5 text-[#111820] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-[#ff9900]/80 hover:bg-[#fffaf0] sm:h-14 sm:px-4 md:h-16"
                  >
                    <KindleLogo />
                  </a>
                  <a
                    href={barnesNobleHardcoverUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy The Principles of MESLO at Barnes & Noble"
                    className="flex h-12 min-w-0 items-center justify-center rounded-lg border border-white/15 bg-white px-2.5 shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-[#3a7567]/80 hover:bg-[#f7fbf8] sm:h-14 sm:px-4 md:h-16"
                  >
                    <Image
                      src="/images/retailers/barnes-and-noble.svg"
                      alt="Barnes & Noble"
                      width={260}
                      height={22}
                      className="h-auto w-full max-w-[220px] object-contain"
                    />
                  </a>
                  <a
                    href={walmartHardcoverUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buy The Principles of MESLO hardcover at Walmart"
                    className="flex h-12 min-w-0 items-center justify-center rounded-lg border border-white/15 bg-white px-2.5 shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-[#0053e2]/80 hover:bg-[#f3f8ff] sm:h-14 sm:px-4 md:h-16"
                  >
                    <Image
                      src="/images/retailers/walmart.svg"
                      alt=""
                      width={201}
                      height={36}
                      className="h-auto w-full max-w-32 object-contain"
                    />
                  </a>
                  <a
                    id="audiobook"
                    href={spotifyAudiobookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Listen to The Principles of MESLO on Spotify"
                    className="flex h-12 min-w-0 scroll-mt-32 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white px-2.5 text-[#111820] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-[#1ed760]/80 hover:bg-[#f3fff6] sm:h-14 sm:px-4 md:h-16"
                  >
                    <SpotifyLogo />
                    <span className="text-center text-xs font-semibold sm:text-sm">Listen on Spotify</span>
                  </a>
                  <a
                    href={audibleAudiobookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Listen to The Principles of MESLO audiobook"
                    className="flex h-12 min-w-0 items-center justify-center rounded-lg border border-lime-400 bg-white px-2.5 text-[#111820] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-lime-50 sm:h-14 sm:px-4 md:h-16"
                  >
                    <Image
                      src="/images/retailers/audible.svg"
                      alt=""
                      width={160}
                      height={63}
                      className="h-auto max-h-10 w-full max-w-[128px] object-contain"
                    />
                    <span className="sr-only">Listen on Audible, an Amazon company</span>
                  </a>
                </div>
                <p className="mt-3 text-sm text-[#d6e2eb]">
                  <Link
                    href="/book"
                    className="inline-block rounded-sm py-1 underline decoration-white/30 underline-offset-4 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b7d63d]"
                  >
                    Not sure yet? Explore what&apos;s inside the book →
                  </Link>
                </p>
                <section className="signed-book" aria-labelledby="signed-book-title">
                  <div className="signed-book__content">
                    <div>
                      <span className="signed-book__eyebrow">DIRECT FROM THE AUTHOR</span>
                      <h3 id="signed-book-title" className="scroll-mt-32">Give a signed copy.</h3>
                      <strong className="signed-book__price">$40 shipped</strong>
                      <p>
                        A personally signed paperback for the entrepreneur, contractor, or business
                        owner in your life.
                      </p>
                    </div>

                    <Link
                      href="/checkout"
                      className="signed-book__button no-underline hover:no-underline focus:no-underline"
                      aria-label="Order a signed paperback for $40 shipped"
                    >
                      Order Signed Copy <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </section>
              </section>
            </div>

            <section aria-labelledby="preface-heading" className="relative z-10 mx-auto mt-2 w-full max-w-xl text-center md:col-span-2">
              <SectionLabel>Free Audio Preview</SectionLabel>
              <h2 id="preface-heading" className="scroll-mt-32 text-2xl font-bold text-white">
                Listen Before You Buy
              </h2>
              <p className="mt-3 text-base leading-7 text-[#d2dce4]">
                Discover the principles behind profitable pricing and sustainable business
                ownership, narrated by the author.
              </p>
              <audio
                controls
                preload="metadata"
                className="mt-4 w-full"
                aria-label="The Principles of MESLO audiobook preface"
              >
                <source src={prefaceAudioUrl} type="audio/mpeg" />
                Your browser does not support audio playback.
              </audio>
            </section>

            <div className="relative z-10 flex items-center justify-center md:col-start-2 md:row-start-1 md:min-h-[520px] lg:min-h-[620px]">
              <div className="relative flex h-full w-full items-center justify-center">
                <div className="absolute -inset-8 rounded-[2rem] bg-[#64c4ff]/15 blur-3xl" />
                <Image
                  src="/meslo-book-angled.png"
                  alt="The Principles of MESLO angled book cover"
                  width={900}
                  height={1400}
                  priority
                  className="relative h-auto max-h-[520px] w-auto max-w-full object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.5)] md:max-h-[min(68svh,620px)] lg:max-h-[min(74svh,700px)]"
                />
              </div>
            </div>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 sm:px-6 sm:py-12 md:grid-cols-2 lg:px-8">
          <section aria-labelledby="beyond-estimate-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <SectionLabel>Beyond the Estimate</SectionLabel>
            <h2 id="beyond-estimate-heading" className="text-2xl font-bold text-white">
              You Know Your Trade. Do You Know Your Numbers?
            </h2>
            <p className="mt-3 leading-7 text-[#d2dce4]">
              Mastering your craft is one thing. Building a profitable, sustainable business is
              another. Discover how estimating, pricing strategy, financial literacy, and
              operational systems work together.
            </p>
            <Link href="/book" className="mt-4 inline-block text-sm font-semibold text-[#b7d63d] underline-offset-4 hover:underline">
              Explore the Book →
            </Link>
          </section>

          <section aria-labelledby="experience-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <SectionLabel>Built from Experience</SectionLabel>
            <h2 id="experience-heading" className="text-2xl font-bold text-white">
              Practical Knowledge. Real-World Application.
            </h2>
            <p className="mt-3 leading-7 text-[#d2dce4]">
              Written by an entrepreneur, former U.S. Army Captain, and federal government
              contractor. Business principles developed through years of ownership, leadership,
              and lessons learned in the field.
            </p>
            <a href="https://davidcmolina.com/about/" className="mt-4 inline-block text-sm font-semibold text-[#b7d63d] underline-offset-4 hover:underline">
              Meet the Author →
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}

function SpotifyLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-9 w-9 shrink-0"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="12" fill="#1ed760" />
      <path
        d="M5.1 9.2c4.6-1.4 9.9-.9 13.7 1.4M6 12.2c3.8-1.1 8.3-.7 11.5 1.2m-10.3 1.8c3.1-.8 6.6-.5 9.2 1"
        fill="none"
        stroke="#111820"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function AmazonLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-auto w-full max-w-[170px]"
      fill="none"
      viewBox="0 0 220 70"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        fill="#111820"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="42"
        fontWeight="700"
        letterSpacing="-1"
        x="10"
        y="42"
      >
        amazon
      </text>
      <path
        d="M61 53c34 14 72 11 105-8"
        stroke="#ff9900"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M151 44c8 0 15 1 22 4-5 4-10 8-16 12"
        stroke="#ff9900"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
    </svg>
  );
}

function KindleLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-auto w-full max-w-[170px]"
      fill="none"
      viewBox="0 0 220 70"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        fill="#111820"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="43"
        fontWeight="600"
        letterSpacing="-2"
        x="26"
        y="43"
      >
        kindle
      </text>
      <path
        d="M57 52c34 14 72 11 105-8"
        stroke="#ff9900"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M147 43c8 0 15 1 22 4-5 4-10 8-16 12"
        stroke="#ff9900"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
    </svg>
  );
}
