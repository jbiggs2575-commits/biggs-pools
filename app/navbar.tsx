import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-10 lg:px-16"
      >
        <Link
          className="flex items-center gap-3"
          href="/"
          aria-label="Biggs Pools home"
        >
          <svg
            aria-hidden="true"
            className="size-11 shrink-0"
            fill="none"
            viewBox="0 0 48 48"
          >
            <circle cx="24" cy="24" r="23" fill="#115e59" />
            <text
              x="24"
              y="30"
              fill="white"
              fontFamily="Arial, Helvetica, sans-serif"
              fontSize="23"
              fontWeight="700"
              textAnchor="middle"
            >
              B
            </text>
            <path
              d="M9 35c3-3 6 3 9 0s6 3 9 0 6 3 9 0 4 1 4 1"
              stroke="#99f6e4"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M11 39c3-3 5 2 8 0s5 2 8 0 5 2 8 0 3 1 3 1"
              stroke="#5eead4"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </svg>
          <span className="text-base font-bold tracking-wide text-slate-900">
            BIGGS <span className="text-teal-800">POOLS</span>
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-xs font-medium text-slate-700 sm:gap-x-7 sm:text-sm">
          <Link className="transition hover:text-teal-700" href="/services">
            Services
          </Link>
          <Link className="transition hover:text-teal-700" href="/our-work">
            Our work
          </Link>
          <Link className="transition hover:text-teal-700" href="/about">
            About
          </Link>
          <Link
            className="rounded-full bg-teal-800 px-4 py-2.5 text-white transition hover:bg-teal-700 sm:px-5"
            href="/contact"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}