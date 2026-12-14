import Link from "next/link";
import Navbar from "../navbar";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center bg-[#e0f2fe] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <section className="mx-auto w-full max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            Start dreaming
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
            Ready to make a splash?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Have a pool or outdoor living idea in mind, or want to ask about
            Royal Spas hot tubs? Get in touch with Biggs Pools to start a
            conversation.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              className="inline-flex rounded-full bg-blue-800 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              href="tel:7654806924"
            >
              Call 765-480-6924
            </a>
            <a
              className="inline-flex rounded-full border border-blue-800 px-6 py-3 font-semibold text-blue-800 transition hover:bg-blue-800 hover:text-white"
              href="mailto:jbiggs2575@gmail.com"
            >
              Email jbiggs2575@gmail.com
            </a>
          </div>
          <p className="mt-6 text-slate-600">
            Serving Kokomo, Indiana and surrounding areas.
          </p>
          <Link
            className="mt-8 inline-flex font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-600"
            href="/services"
          >
            Explore our services
          </Link>
        </section>
      </main>
    </>
  );
}
