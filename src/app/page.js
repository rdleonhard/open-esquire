import Link from "next/link";
import ContactForm from "../components/ContactForm";
import { links, practices } from "../lib/content";

const methods = [
  {
    t: "Structured risk memos",
    d: "Plain English, citations where they matter, and a recommended path.",
  },
  {
    t: "Negotiation that preserves the deal",
    d: "Redlines and fallback positions aligned to your commercial goals.",
  },
  {
    t: "Operator-first cadence",
    d: "Advice timed to milestones: fundraising, launches, and diligence windows.",
  },
];

export default function Home() {
  return (
    <>
      <section className="oe-hero" aria-labelledby="hero-title">
        <div>
          <p className="oe-label">Open Esquire · Pittsburgh, Pennsylvania</p>
          <h1 id="hero-title" className="oe-title">
            Counsel for the <span className="oe-nowrap">on-chain</span>{" "}
            economy.
          </h1>
          <p className="oe-lede">
            Attorney-led counsel for founders, funds, and operators: corporate
            and securities work, digital-asset mechanics, and regulatory
            strategy you can actually ship against.
          </p>
          <div className="oe-actions">
            <a href="#contact" className="oe-btn">
              Request a consult
            </a>
            <Link href="/bio" className="oe-btn oe-btn--ghost">
              Credentials
            </Link>
          </div>
        </div>

        <aside className="oe-meta-card" aria-label="At a glance">
          <p className="oe-label">At a glance</p>
          <dl className="oe-meta">
            <dt>Counsel</dt>
            <dd>Robert D. Leonhard</dd>
            <dt>Admitted</dt>
            <dd>Pennsylvania</dd>
            <dt>Experience</dt>
            <dd>17+ years in private practice</dd>
            <dt>Clients</dt>
            <dd>30+ across the Ethereum ecosystem</dd>
            <dt>Also</dt>
            <dd>General Counsel, CW Digital Funds</dd>
            <dt>Focus</dt>
            <dd className="re">Securities · Digital assets · Regulatory</dd>
          </dl>
        </aside>
      </section>

      <section
        id="practice"
        className="oe-section"
        aria-labelledby="practice-title"
      >
        <div className="oe-section-head">
          <p className="oe-label">Practice</p>
          <h2 id="practice-title" className="oe-h2">
            Where law meets product, markets, and code.
          </h2>
          <p className="oe-p oe-prose">
            Structured advice for decisions that cannot wait: launches,
            partnerships, token design, fund formation, and the memos that keep
            boards aligned.
          </p>
        </div>
        <ol className="oe-points oe-points--split">
          {practices.map((p) => (
            <li key={p.title}>
              <div>
                <h3 className="oe-h3">{p.title}</h3>
                <p className="oe-p">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="oe-section" aria-labelledby="engagement-title">
        <div className="oe-grid-aside">
          <div>
            <p className="oe-label">Engagement</p>
            <h2 id="engagement-title" className="oe-h2">
              Serious work product. Zero theatrics.
            </h2>
            <p className="oe-p oe-prose" style={{ marginTop: 14 }}>
              You get decision-ready options, crisp writing, and direct access
              to judgment—not a parade of juniors or vague “it depends.”
            </p>
          </div>
          <ol className="oe-points">
            {methods.map((m) => (
              <li key={m.t}>
                <div>
                  <h3 className="oe-h3">{m.t}</h3>
                  <p className="oe-p">{m.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="oe-section" aria-labelledby="counsel-title">
        <div className="oe-grid-aside">
          <div className="oe-prose">
            <p className="oe-label">Counsel</p>
            <h2 id="counsel-title" className="oe-h2">
              Robert D. Leonhard
            </h2>
            <p className="oe-p" style={{ marginTop: 14 }}>
              Founder of Open Esquire and General Counsel of CW Digital Funds, a
              digital-asset investment manager. Seventeen-plus years in private
              practice, and outside counsel to more than thirty clients across
              the Ethereum ecosystem on offerings, funds, DAOs, governance,
              commercial transactions, enforcement questions, and compliance.
            </p>
            <p className="oe-p">
              Author of five working papers on Ethereum (2016–2019), cited in
              the Journal of Financial Regulation, a European Commission Joint
              Research Centre report, and the UMKC Law Review. Served in the
              West Virginia Army National Guard from 1999 to 2005 as a Field
              Artillery NCO, deployed December 2003 to March 2005 with the
              10th Mountain Division.
            </p>
            <div className="oe-actions">
              <Link href="/bio" className="oe-btn oe-btn--ghost">
                Full credentials
              </Link>
            </div>
          </div>
          <div>
            <p className="oe-label oe-label--muted">The record</p>
            <ul className="oe-linklist" style={{ marginTop: 14 }}>
              <li>
                <Link href="/bio">Credentials &amp; background</Link>
              </li>
              <li>
                <Link href="/blog#research">Research papers on SSRN</Link>
              </li>
              <li>
                <a href={links.verifier} rel="noopener noreferrer">
                  Open Esquire Verifier ↗
                </a>
              </li>
              <li>
                <a href={links.github} rel="noopener noreferrer">
                  Code on GitHub ↗
                </a>
              </li>
              <li>
                <a href={links.profile} rel="noopener noreferrer">
                  Personal profile ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="oe-section" aria-labelledby="writing-title">
        <div className="oe-grid-aside">
          <div className="oe-prose">
            <p className="oe-label">Writing</p>
            <h2 id="writing-title" className="oe-h2">
              Insights.
            </h2>
            <p className="oe-p" style={{ marginTop: 14 }}>
              Selected publications and notes on law, technology, and emerging
              markets, aimed at founders, builders, and practitioners.
            </p>
            <Link href="/blog" className="oe-more">
              Read insights →
            </Link>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="oe-section"
        aria-labelledby="contact-title"
      >
        <div className="oe-grid-aside">
          <div>
            <p className="oe-label">Contact</p>
            <h2 id="contact-title" className="oe-h2">
              Tell us what you are building—and your timeline.
            </h2>
            <p className="oe-p oe-prose" style={{ marginTop: 14 }}>
              A short note with context is enough to start. We will reply with
              availability and suggested next steps.
            </p>
            <ContactForm />
          </div>
          <div>
            <p className="oe-label oe-label--muted">Also</p>
            <ul className="oe-linklist" style={{ marginTop: 14 }}>
              <li>
                <Link href="/bio">Read the attorney bio first</Link>
              </li>
              <li>
                <Link href="/blog">Browse insights</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
