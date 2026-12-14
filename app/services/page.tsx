import Link from "next/link";
import Navbar from "../navbar";

const services = [
  {
    title: "Swimming pools",
    description:
      "Create a refreshing place to unwind, play, and make the most of sunny days at home.",
  },
  {
    title: "Hot tubs",
    description:
      "Explore Royal Spas hot tubs with Biggs Pools, an authorized dealer. Ask us about the current lineup and options for your space.",
  },
  {
    title: "Outdoor living",
    description:
      "Make the area around the water feel like a natural extension of your home.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <section className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            Find your kind of water
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
            Your backyard, your way.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Whether you picture a pool for summer afternoons or a hot tub for
            quiet evenings, start with the way you want to feel at home.
          </p>
        </section>

        <section
          aria-label="Pool and outdoor living services"
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {services.map((service) => (
            <article
              className="rounded-3xl border border-slate-200 bg-white p-8 text-center"
              key={service.title}
            >
              <h2 className="text-2xl font-semibold text-slate-900">
                {service.title}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {service.description}
              </p>
              {service.title === "Hot tubs" && (
                <Link
                  className="mt-5 inline-flex font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-600"
                  href="/products#royal-spas"
                >
                  Browse Royal Spas
                </Link>
              )}
            </article>
          ))}
        </section>

        <Link
          className="mx-auto mt-12 flex w-fit rounded-full bg-blue-800 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          href="/contact"
        >
          Talk with us
        </Link>
      </main>
    </>
  );
}
