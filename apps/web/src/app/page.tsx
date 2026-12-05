import { Ledger } from "@/components/ledger";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#your-bill">
        Skip to checking your bill
      </a>
      <header className="masthead shell">
        <a className="wordmark" href="/" aria-label={`${site.name}, home`}>
          {site.name}
          <span aria-hidden="true">.</span>
        </a>
        <a className="masthead-action" href="#your-bill">
          Check your bill
        </a>
      </header>

      <main>
        <section className="intro shell" aria-labelledby="intro-heading">
          <p className="eyebrow">Cloud cost review · AWS, Azure, Google Cloud</p>
          <h1 id="intro-heading">
            Your cloud bill,{" "}
            <span className="pen-word">
              corrected
              <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 C 40 3, 90 11, 130 6 S 185 4, 198 7" pathLength={1} />
              </svg>
            </span>{" "}
            line by line.
          </h1>
          <div className="intro-body">
            <p className="lede">
              We read every line, fix what is wasted together with your team, and show the saving on
              the next invoice. What is already right, we say so and leave alone.
            </p>
            <p className="intro-cue">
              Below is a sample bill, reviewed in full. Scroll, and the corrections are written in.
            </p>
          </div>
        </section>

        <section className="review shell" aria-label="Sample bill, reviewed">
          <Ledger />
        </section>
      </main>

      <footer className="colophon shell">
        <p>
          Prototype. The account, every figure and every note on this page are a sample, not a
          client.
        </p>
        <p>© 2026 {site.name}</p>
      </footer>
    </>
  );
}
