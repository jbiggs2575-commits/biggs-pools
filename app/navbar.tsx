"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isExploreActive = ["/services", "/products", "/our-work"].includes(
    pathname,
  );

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-col px-6 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-10 lg:px-16"
      >
        <div className="flex items-center justify-between sm:block">
          <Link
            className="flex items-center gap-3"
            href="/"
            aria-label="Biggs Pools home"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <svg
              aria-hidden="true"
              className="size-11 shrink-0"
              fill="none"
              viewBox="0 0 48 48"
            >
              <circle cx="24" cy="24" r="23" fill="#1d4ed8" />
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
                stroke="#bfdbfe"
                strokeLinecap="round"
                strokeWidth="2"
              />
              <path
                d="M11 39c3-3 5 2 8 0s5 2 8 0 5 2 8 0 3 1 3 1"
                stroke="#7dd3fc"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
            <span className="text-base font-bold tracking-wide text-slate-900">
              BIGGS <span className="text-blue-800">POOLS</span>
            </span>
          </Link>
          <details className="group relative sm:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-blue-200 text-blue-900 transition hover:bg-blue-50 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Toggle navigation menu</span>
              <svg
                aria-hidden="true"
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 6h18M3 12h18M3 18h18"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              </svg>
            </summary>
            <div className="absolute right-0 top-full z-30 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 text-sm font-medium text-slate-700 shadow-lg">
              {pathname !== "/" && (
                <Link
                  aria-current={pathname === "/" ? "page" : undefined}
                  className="block rounded-md px-3 py-2.5 transition hover:bg-blue-50 hover:text-blue-900"
                  href="/"
                  onClick={(event) =>
                    event.currentTarget.closest("details")?.removeAttribute("open")
                  }
                >
                  Home
                </Link>
              )}
              <Link
                aria-current={pathname === "/services" ? "page" : undefined}
                className={`block rounded-md px-3 py-2.5 transition hover:bg-blue-50 hover:text-blue-900 ${pathname === "/services" ? "bg-blue-50 text-blue-900" : ""}`}
                href="/services"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Services
              </Link>
              <Link
                aria-current={pathname === "/products" ? "page" : undefined}
                className={`block rounded-md px-3 py-2.5 transition hover:bg-blue-50 hover:text-blue-900 ${pathname === "/products" ? "bg-blue-50 text-blue-900" : ""}`}
                href="/products"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Products
              </Link>
              <Link
                aria-current={pathname === "/our-work" ? "page" : undefined}
                className={`block rounded-md px-3 py-2.5 transition hover:bg-blue-50 hover:text-blue-900 ${pathname === "/our-work" ? "bg-blue-50 text-blue-900" : ""}`}
                href="/our-work"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Our work
              </Link>
              <Link
                aria-current={pathname === "/about" ? "page" : undefined}
                className={`block rounded-md px-3 py-2.5 transition hover:bg-blue-50 hover:text-blue-900 ${pathname === "/about" ? "bg-blue-50 text-blue-900" : ""}`}
                href="/about"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                About
              </Link>
              <Link
                aria-current={pathname === "/contact" ? "page" : undefined}
                className="mt-1 block rounded-md bg-blue-800 px-3 py-2.5 text-center text-white transition hover:bg-blue-700"
                href="/contact"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Contact
              </Link>
            </div>
          </details>
        </div>
        <div className="hidden flex-wrap items-center gap-x-2 gap-y-2 text-xs font-medium text-slate-700 sm:flex sm:gap-x-4 sm:text-sm">
          {pathname !== "/" && (
            <Link
              className="rounded-full px-3 py-2 transition hover:text-blue-800"
              href="/"
            >
              Home
            </Link>
          )}
          <details className="group relative">
            <summary
              className={`flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 transition hover:text-blue-800 [&::-webkit-details-marker]:hidden ${
                isExploreActive
                  ? "bg-blue-50 text-blue-900 ring-1 ring-blue-200"
                  : ""
              }`}
            >
              Explore
              <svg
                aria-hidden="true"
                className="size-3 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 16 16"
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </summary>
            <div className="absolute left-0 top-full z-30 mt-2 min-w-44 rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-700 shadow-lg">
              <Link
                aria-current={pathname === "/services" ? "page" : undefined}
                className="block rounded-md px-3 py-2 transition hover:bg-blue-50 hover:text-blue-900"
                href="/services"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Services
              </Link>
              <Link
                aria-current={pathname === "/products" ? "page" : undefined}
                className="block rounded-md px-3 py-2 transition hover:bg-blue-50 hover:text-blue-900"
                href="/products"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Products
              </Link>
              <Link
                aria-current={pathname === "/our-work" ? "page" : undefined}
                className="block rounded-md px-3 py-2 transition hover:bg-blue-50 hover:text-blue-900"
                href="/our-work"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                Our work
              </Link>
            </div>
          </details>
          <Link
            aria-current={pathname === "/about" ? "page" : undefined}
            className={`rounded-full px-3 py-2 transition hover:text-blue-800 ${
              pathname === "/about"
                ? "bg-blue-50 text-blue-900 ring-1 ring-blue-200"
                : ""
            }`}
            href="/about"
          >
            About
          </Link>
          <Link
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`rounded-full bg-blue-800 px-4 py-2.5 text-white transition hover:bg-blue-700 sm:px-5 ${
              pathname === "/contact" ? "ring-2 ring-blue-300 ring-offset-2" : ""
            }`}
            href="/contact"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}