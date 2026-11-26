'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import HeaderRightControls from '@/components/HeaderRightControls';
import { siteNavigation } from '@/lib/site-navigation';

export default function GlobalHeader() {
  const pathname = usePathname();
  const instagramUrl = 'https://www.instagram.com/principlesofmeslo';

  if (pathname === '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f2432]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 max-[374px]:gap-2 max-[374px]:px-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl border border-[#64c4ff]/25 bg-[#64c4ff]/10 px-3 py-2 text-[#e9f0f5] transition hover:bg-[#64c4ff]/20 max-[374px]:gap-2 max-[374px]:px-2"
        >
          <span className="rounded-lg border border-[#64c4ff]/25 bg-[#64c4ff]/10 p-1.5">
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="1" y="17" width="18" height="2" rx="1" fill="#5A82A3" />
              <rect x="3" y="11" width="3" height="6" rx="1" fill="#64C4FF" />
              <rect x="8" y="9" width="3" height="8" rx="1" fill="#64C4FF" />
              <rect x="13" y="6" width="3" height="11" rx="1" fill="#64C4FF" />
              <path d="M2 13.5C6.8 13.5 9.8 11 14.5 5.5" stroke="#B7D63D" strokeWidth="2" strokeLinecap="round" />
              <path d="M12.8 5.5H15.8V8.4" stroke="#B7D63D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-base font-medium tracking-[0.04em] [font-family:'Iowan_Old_Style','Palatino_Linotype','Book_Antiqua',Palatino,Georgia,serif]">
            Principles of MESLO
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm text-[#d2dce4] md:flex">
            {siteNavigation.map(({ href, label }) => (
              <Link key={href} href={href} className="transition hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
          <HeaderRightControls instagramUrl={instagramUrl} />
        </div>
      </div>
    </header>
  );
}
