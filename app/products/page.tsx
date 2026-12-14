import Image from "next/image";
import Link from "next/link";
import Navbar from "../navbar";

const products = [
  {
    name: "Swimming pools",
    id: null,
    brand: null,
    dealerLabel: null,
    description:
      "Explore pool options for turning your backyard into a place to swim, play, and unwind.",
    image: "/Pool%20Pics/newPool1.jpg",
    imageAlt: "A completed backyard pool project",
  },
  {
    name: "Hot tubs",
    id: "royal-spas",
    brand: "Royal Spas",
    dealerLabel: "Authorized Royal Spas dealer",
    description:
      "Explore Royal Spas hot tubs with local guidance from Biggs Pools. Ask us for the current lineup, available options, and pricing.",
    image: null,
    imageAlt: "",
  },
  {
    name: "Pool liners",
    id: null,
    brand: null,
    dealerLabel: null,
    description:
      "Refresh your pool with a liner selection suited to your pool and personal style.",
    image: "/Pool%20Pics/newLiner1.jpg",
    imageAlt: "A pool liner replacement project",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#e0f2fe]">
          <div className="mx-auto max-w-7xl px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-16">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Biggs Pools · Product selections
            </p>
            <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Find the right fit for your backyard.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Browse our pool, hot tub, and liner options. Selections can change,
              so get in touch for current products and details.
            </p>
          </div>
        </section>

        <section
          aria-label="Product categories"
          className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:px-10 md:grid-cols-2 lg:grid-cols-3 lg:px-16 lg:py-20"
        >
          {products.map((product) => (
            <article
              className="overflow-hidden border-b border-slate-200 pb-7 text-center"
              id={product.id ?? undefined}
              key={product.name}
            >
              {product.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    alt={product.imageAlt}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    src={product.image}
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="flex aspect-[4/3] items-center justify-center rounded-lg bg-[#dbeafe]"
                >
                  <div>
                    <p className="text-3xl font-semibold text-blue-950">
                      {product.brand ?? "Relax at home"}
                    </p>
                    {product.brand && (
                      <p className="mt-2 text-sm font-bold uppercase tracking-[0.15em] text-blue-800">
                        Available at Biggs Pools
                      </p>
                    )}
                  </div>
                </div>
              )}
              <h2 className="mt-6 text-2xl font-semibold text-slate-900">
                {product.name}
              </h2>
              {product.dealerLabel && (
                <p className="mt-2 text-sm font-bold text-blue-800">
                  {product.dealerLabel}
                </p>
              )}
              <p className="mt-3 min-h-14 leading-7 text-slate-600">
                {product.description}
              </p>
              <Link
                className="mt-5 inline-flex font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-600"
                href="/contact"
              >
                {product.brand ? "Ask about Royal Spas" : `Ask about ${product.name.toLowerCase()}`}
              </Link>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}