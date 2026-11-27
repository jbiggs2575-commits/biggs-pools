import Link from "next/link";

const siteLinks = [
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102d35] px-6 py-10 text-slate-200 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <section>
          <h2 className="text-lg font-bold tracking-wide text-white">
            BIGGS <span className="text-teal-300">POOLS</span>
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
            Pool and hot tub projects serving Kokomo, Indiana and surrounding
            areas.
          </p>
        </section>

        <nav aria-label="Footer navigation">
          <h2 className="font-semibold text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <Link
                  className="transition hover:text-teal-300"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section>
          <h2 className="font-semibold text-white">Get in touch</h2>
          <a
            className="mt-3 inline-block text-sm transition hover:text-teal-300"
            href="tel:7654806924"
          >
            765-480-6924
          </a>
          <h3 className="mt-5 text-sm font-semibold text-white">Follow us</h3>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li>
              <a
                className="transition hover:text-teal-300"
                href="https://www.facebook.com/jerry.biggs.31"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                className="transition hover:text-teal-300"
                href="https://www.linkedin.com/in/jerry-biggs-4647a0437"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </section>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-5 text-xs text-slate-400">
        © {new Date().getFullYear()} Biggs Pools. All rights reserved.
      </p>
    </footer>
  );
}
