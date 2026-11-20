import Image from "next/image";
import Link from "next/link";
import Navbar from "./navbar";

const services = [
  {
    number: "01",
    title: "Swimming pools",
    description:
      "Create a refreshing place to unwind, play, and make the most of sunny days at home.",
  },
  {
    number: "02",
    title: "Hot tubs",
    description:
      "Bring a little everyday relaxation to your backyard with a space made for slowing down.",
  },
  {
    number: "03",
    title: "Outdoor living",
    description:
      "Make the area around the water feel like a natural extension of your home.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f5f4ee]">
          <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-16 lg:py-20">
            <div className="max-w-xl">
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-teal-700">
                Biggs Pools · Pool &amp; spa living
              </p>
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
                Make room for a little more blue.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                From refreshing swims to slow evenings in the hot tub, make
                your backyard a place you can enjoy every day.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  className="rounded-full bg-teal-800 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
                  href="#services"
                >
                  Explore the possibilities
                </Link>
                <Link
                  className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:border-teal-800 hover:text-teal-800"
                  href="#contact"
                >
                  Get in touch
                </Link>
              </div>
              <p className="mt-8 text-sm text-slate-500">
                Thoughtful pool and hot tub inspiration for your home.
              </p>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] sm:min-h-[480px]">
              <Image
                alt="Backyard swimming pool at sunset"
                src="/pool-sunset.webp"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
              <p className="absolute bottom-7 left-7 max-w-xs text-xl font-medium text-white sm:bottom-9 sm:left-9">
                A backyard that feels like your own getaway.
              </p>
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16"
          id="services"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Find your kind of water
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Your backyard, your way.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Whether you picture a pool for summer afternoons or a hot tub
              for quiet evenings, start with the way you want to feel at home.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article
                className="rounded-3xl border border-slate-200 bg-white p-8"
                key={service.number}
              >
                {/* <p className="text-sm font-semibold tracking-widest text-teal-700">
                  {service.number}
                </p> */}
                <h3 className="mt-8 text-2xl font-semibold text-slate-900 text-center">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#102d35] py-24 text-white" id="our-work">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
                  A little inspiration
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Picture yourself here.
                </h2>
              </div>
              <p className="max-w-md leading-7 text-slate-300">
                Explore a few ideas for bringing more time by the water into
                your everyday.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <div className="relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[420px]">
                <Image
                  alt="Blue swimming pool surrounded by a stone patio"
                  src="/pool-home.jpg"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[420px]">
                <Image
                  alt="Wide backyard pool with a patio and outdoor seating"
                  src="/pool-retreat.jpg"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-10 md:grid-cols-2 md:items-center lg:px-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Get to know us
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Big moments start in the backyard.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">
              Biggs Pools is here to help you imagine a backyard that fits
              your home, your people, and the way you like to relax.
            </p>
            <Link
              className="mt-6 inline-flex font-semibold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-600"
              href="/about"
            >
              More about Biggs Pools
            </Link>
          </div>
        </section>

        <section className="bg-[#e7f2ef] px-6 py-20 sm:px-10 lg:px-16" id="contact">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Start dreaming
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Ready to make a splash?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Have a pool or hot tub in mind? Add your business phone number
              and email here so customers can get in touch.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-[#102d35] px-6 py-8 text-center text-sm text-slate-300">
        <p>Biggs Pools</p>
      </footer>
    </>
  );
}
