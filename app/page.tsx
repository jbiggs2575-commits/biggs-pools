import Link from "next/link";
import Navbar from "./navbar";

import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-sky-50">
          <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-16 lg:py-20">
            <div className="mx-auto max-w-xl text-center">
              {/* <Image
                alt="Biggs Pools & Spas logo"
                className="mx-auto mb-2 size-28 object-contain"
                height={256}
                loading="eager"
                src="/Pool%20Pics/biggslogo1.jpeg"
                width={256}
              /> */}
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-blue-700">
                Biggs Pools · Pool &amp; spa living
              </p>
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-6xl">
                Make room for a little more blue.
              </h1>
              <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-slate-600">
                From refreshing swims to slow evenings in a Royal Spas hot tub,
                make your backyard a place you can enjoy every day.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  className="rounded-full bg-blue-800 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                  href="/services"
                >
                  Explore our services
                </Link>
                <Link
                  className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:border-blue-800 hover:text-blue-800"
                  href="/contact"
                >
                  Contact us
                </Link>
              </div>
              <p className="mt-8 text-sm text-slate-500">
                Thoughtful pool and hot tub inspiration for your home.
              </p>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] sm:min-h-[480px]">
              <Image
                alt="Backyard swimming pool at sunset"
                src="/Pool1.jpg"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
              <p className="absolute bottom-7 left-1/2 w-[calc(100%-3.5rem)] max-w-xs -translate-x-1/2 text-center text-xl font-medium text-white sm:bottom-9">
                A backyard that feels like your own getaway.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 text-center sm:px-10 md:grid-cols-2 md:items-center lg:px-16">
          <div className="mx-auto max-w-xl md:order-2">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Get to know us
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Big moments start in the backyard.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-slate-600">
              Biggs Pools is here to help you imagine a backyard that fits
              your home, your people, and the way you like to relax.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3">
              <Link
                className="inline-flex font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-600"
                href="/about"
              >
                More about Biggs Pools
              </Link>
              <Link
                className="inline-flex font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-600"
                href="/our-work"
              >
                Explore our work
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-lg md:order-1">
            <Image
              alt="Wide view of a backyard pool and patio"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              src="/Pool3.jpg"
            />
          </div>
        </section>
      </main>

    </>
  );
}
