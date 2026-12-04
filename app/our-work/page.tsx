import Image from "next/image";
import Link from "next/link";
import Navbar from "../navbar";

const beforeAndAfterProjects = [
  {
    title: "Pool liner refresh",
    before: {
      src: "/Pool%20Pics/oldLiner1.jpg",
      alt: "Pool before its liner replacement",
    },
    after: {
      src: "/Pool%20Pics/newLiner1.jpg",
      alt: "Pool after its new liner was installed",
    },
  },
  {
    title: "Pool liner replacement",
    before: {
      src: "/Pool%20Pics/oldLiner2.jpg",
      alt: "Pool before its liner replacement",
    },
    after: {
      src: "/Pool%20Pics/newLiner2.jpg",
      alt: "Pool after its new liner was installed",
    },
  },
  {
    title: "Pool liner renovation",
    before: {
      src: "/Pool%20Pics/oldLiner3.jpg",
      alt: "Pool before its liner renovation",
    },
    after: {
      src: "/Pool%20Pics/newLiner3.jpg",
      alt: "Pool after its liner renovation",
    },
  },
  {
    title: "Pool painting project",
    before: {
      src: "/Pool%20Pics/beforePaint.jpg",
      alt: "Pool before painting",
    },
    after: {
      src: "/Pool%20Pics/afterPaint.jpg",
      alt: "Pool after painting",
    },
  },
  {
    title: "Pool surface refresh",
    before: {
      src: "/Pool%20Pics/beforePaint1.jpg",
      alt: "Pool before its surface refresh",
    },
    after: {
      src: "/Pool%20Pics/afterPaint1.jpg",
      alt: "Pool after its surface refresh",
    },
  },
  {
    title: "Pool finish update",
    before: {
      src: "/Pool%20Pics/beforePaint2.jpg",
      alt: "Pool before its finish update",
    },
    after: {
      src: "/Pool%20Pics/afterPaint2.jpg",
      alt: "Pool after its finish update",
    },
  },
];

const gallery = [
  { src: "/Pool%20Pics/pool1.jpg", alt: "Backyard pool project" },
  { src: "/Pool%20Pics/closePool.jpg", alt: "Pool secured with its safety cover" },
  { src: "/Pool%20Pics/openPool.jpg", alt: "Open backyard pool" },
  { src: "/Pool%20Pics/oldPool1.jpg", alt: "Pool renovation in progress" },
  { src: "/Pool%20Pics/poolOpen.jpg", alt: "Open above-ground pool" },
  { src: "/Pool%20Pics/poolClosed.jpg", alt: "Above-ground pool covered for protection" },
  { src: "/Pool%20Pics/pool.jpg", alt: "Finished backyard pool" },
  { src: "/Pool%20Pics/newPool1.jpg", alt: "Newly finished pool" },
];

export default function OurWorkPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#102a43] px-6 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <section className="mx-auto max-w-3xl text-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
                Biggs Pools projects
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
                See the difference.
              </h1>
            </div>
            <p className="mx-auto mt-5 max-w-md leading-7 text-slate-300">
              Browse pool projects from before the work began to the finished
              result.
            </p>
          </section>

          <section
            aria-label="Pool renovation before and after projects"
            className="mt-12 grid gap-6 lg:grid-cols-2"
          >
            {beforeAndAfterProjects.map((project) => (
              <article
                className="overflow-hidden rounded-3xl bg-white/10 p-4 text-center sm:p-5"
                key={project.title}
              >
                <h2 className="mb-4 text-xl font-semibold">{project.title}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[project.before, project.after].map((image, index) => (
                    <figure className="min-w-0" key={image.src}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image
                          alt={image.alt}
                          src={image.src}
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2 text-sm font-semibold text-sky-200">
                        {index === 0 ? "Before" : "After"}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </section>

          <section className="mt-20">
            <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
              More pool projects
            </h2>
            <div
              aria-label="More Biggs Pools project photos"
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {gallery.map((image) => (
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-3xl"
                  key={image.src}
                >
                  <Image
                    alt={image.alt}
                    src={image.src}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12 text-center">
            <Link
              className="inline-flex rounded-full bg-white px-6 py-3 font-semibold text-blue-900 transition hover:bg-blue-100"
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
