import Navbar from "../navbar";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="mx-auto max-w-3xl py-20 text-center sm:py-28" id="about">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
        About Biggs Pools
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
        Make your backyard a place to come together.
      </h1>
      <p className="mt-8 text-lg leading-8 text-slate-600">
        Biggs Pools is all about making room for more moments at home. Whether
        you imagine swimming pool days with family and friends or a hot tub for
        a quieter kind of evening, the possibilities start with what feels
        right for you.
      </p>
      <p className="mt-5 text-lg leading-8 text-slate-600">
        Every home and backyard is different. Explore ideas, consider how you
        want to use your space, and take the first step toward a backyard that
        feels like your own.
      </p>
      <Link
        className="mt-8 inline-flex rounded-full bg-blue-800 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        href="/contact"
      >
        Start a conversation
      </Link>
    </section>
      </main>
    </>
  );
}
