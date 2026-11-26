import Image from "next/image";
import Link from "next/link";
import Navbar from "../navbar";

const gallery = [
  { src: "/pool-home.jpg", alt: "Swimming pool and patio inspiration" },
  { src: "/pool-retreat.jpg", alt: "Backyard pool retreat inspiration" },
  { src: "/pool-sunset.webp", alt: "Pool at sunset inspiration" },
  { src: "/Pool1.jpg", alt: "Backyard swimming pool inspiration" },
  { src: "/Pool2.webp", alt: "Outdoor pool inspiration" },
  { src: "/Pool3.jpg", alt: "Swimming pool design inspiration" },
  { src: "/Pool4.jpeg", alt: "Poolside setting inspiration" },
  { src: "/Pool5.webp", alt: "Backyard pool setting inspiration" },
];

export default function OurWorkPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#102d35] px-6 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
                A little inspiration
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
                Picture yourself here.
              </h1>
            </div>
            <p className="max-w-md leading-7 text-slate-300">
              Explore ideas for bringing more time by the water into your
              everyday.
            </p>
          </section>

          <section
            aria-label="Pool and backyard inspiration gallery"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {gallery.map((image) => (
              <div
                className="relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[340px]"
                key={image.src}
              >
                <Image
                  alt={image.alt}
                  src={image.src}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </section>

          <div className="mt-12">
            <Link
              className="inline-flex rounded-full bg-white px-6 py-3 font-semibold text-teal-900 transition hover:bg-teal-100"
              href="/contact"
            >
              Start a conversation
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
