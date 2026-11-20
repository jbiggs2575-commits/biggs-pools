import About from "./about";
import Navbar from "../navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <About />
      </main>
    </>
  );
}
