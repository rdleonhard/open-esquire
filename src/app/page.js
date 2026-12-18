import Image from "next/image";
import Link from "next/link";
import Block from "../components/Block";
import ContactForm from "../components/ContactForm";
import Countdown from "../components/Countdown";
import Guilloche from "../components/Guilloche";
import { links, methods, posts, practices, proof, steps } from "../lib/content";
import { checkedOn, dates } from "../lib/genius";

const facts = [
  ["17+", "years in private practice"],
  ["30+", "clients across the Ethereum ecosystem"],
  ["GC", "to CW Digital Funds, a digital-asset investment manager"],
  ["PA", "admitted to practice in Pennsylvania"],
];

function PracticeBody({ practice }) {
  // The first letter is the target of the footer's integrity demonstration.
  if (practice.key !== "sec") return practice.body;
  return (
    <>
      <span data-tamper="0" data-original="O">O</span>
      {practice.body.slice(1)}
    </>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero" id="top" data-block="01" data-label="Opening" aria-labelledby="hero-t">
        <Guilloche ax={0.77} ay={0.5} scale={0.47} />
        <div className="hero-seal" aria-hidden="true" data-nohash>
          <Image src="/seal.png" alt="" width={176} height={176} priority unoptimized />
        </div>
        <div className="wrap hero-in">
          <p className="blk-meta" data-nohash>
            <span className="label">Block 01 — Open Esquire · Pittsburgh, Pennsylvania</span>
            <a className="hash" href="#integrity" data-hash-for="01" title="SHA-256 of this section">
              0x······
            </a>
          </p>
          <h1 id="hero-t">
            Counsel for the <em>on-chain</em> economy.
          </h1>
          <p className="lede">
            Securities, fund, and digital-asset law for founders, funds, and operators—from a
            general counsel who has advised more than thirty clients across the Ethereum ecosystem
            and works hands-on with the code.
          </p>
          <div className="actions">
            <a href="#contact" className="btn">
              Request a consult
            </a>
            <Link href="/genius-act" className="btn btn--ghost">
              Stablecoin desk
            </Link>
          </div>
          <dl className="facts">
            {facts.map(([value, label]) => (
              <div key={value}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Block n="02" id="clock" label="The clock" className="blk--clock">
        <div className="clock">
          <div>
            <h2 id="clock-t">Federal stablecoin law.</h2>
            <Countdown
              to={dates.effective}
              lead="The GENIUS Act takes effect in"
              fallback="The GENIUS Act takes effect January 18, 2027."
              passed="The GENIUS Act has been in effect since January 18, 2027."
            />
          </div>
          <div className="clock-side">
            <p>
              On January 18, 2027, issuing a payment stablecoin in the United States becomes a
              licensed activity. The OCC and FDIC rules are final. Treasury’s rules on who may
              issue, offer, and sell are still proposals.
            </p>
            <div className="actions">
              <Link href="/genius-act" className="btn">
                See which provisions reach you
              </Link>
            </div>
            <p className="fine">Rule status checked {checkedOn}.</p>
          </div>
        </div>
      </Block>

      <Block n="03" id="practice" label="Practice">
        <header className="head">
          <h2 id="practice-t">Where law meets product, markets, and code.</h2>
          <p className="lede">
            Structured advice for decisions that cannot wait: launches, partnerships, token design,
            fund formation, and the memos that keep boards aligned.
          </p>
        </header>
        <ul className="rows">
          {practices.map((practice) => (
            <li key={practice.key} className="row">
              <h3>{practice.title}</h3>
              <div>
                <p>
                  <PracticeBody practice={practice} />
                </p>
                {practice.href ? (
                  <Link href={practice.href} className="more">
                    {practice.cta} →
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <div className="divider" aria-hidden="true">
        <Guilloche variant="band" />
      </div>

      <Block n="04" id="record" label="The record">
        <header className="head">
          <h2 id="record-t">Credentials you can check.</h2>
          <p className="lede">The research and the code are public. Follow the links.</p>
        </header>
        <ul className="proof">
          {proof.map((item) => (
            <li key={item.label}>
              <p className="label label--muted">{item.label}</p>
              <h3>{item.claim}</h3>
              <p>{item.detail}</p>
              {item.href ? (
                item.external ? (
                  <a href={item.href} className="more" rel="noopener noreferrer">
                    {item.cta} ↗
                  </a>
                ) : (
                  <Link href={item.href} className="more">
                    {item.cta} →
                  </Link>
                )
              ) : null}
            </li>
          ))}
        </ul>
      </Block>

      <Block n="05" id="engagement" label="Engagement">
        <header className="head">
          <h2 id="engagement-t">Serious work product. Zero theatrics.</h2>
          <p className="lede">
            Decision-ready options, crisp writing, and direct access to judgment. The attorney you
            talk to is the attorney who does the work.
          </p>
        </header>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.t}>
              <span className="steps-n">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.t}</h3>
              <p>{step.d}</p>
            </li>
          ))}
        </ol>
        <ul className="methods">
          {methods.map((method) => (
            <li key={method.t}>
              <h3>{method.t}</h3>
              <p>{method.d}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="06" id="counsel" label="Counsel">
        <div className="counsel">
          <figure className="counsel-fig">
            <Image src="/counsel.jpg" alt="Robert D. Leonhard" width={720} height={1518} unoptimized />
          </figure>
          <div>
            <h2 id="counsel-t">Robert D. Leonhard</h2>
            <p className="lede">
              Robert D. Leonhard leads Open Esquire and serves as General Counsel of CW Digital
              Funds, a digital-asset investment manager.
            </p>
            <p>
              Seventeen-plus years in private practice, and outside counsel to more than thirty
              clients across the Ethereum ecosystem on offerings, funds, DAOs, governance,
              commercial transactions, enforcement questions, and compliance.
            </p>
            <p>
              Author of five working papers on Ethereum (2016–2019), cited in the Journal of
              Financial Regulation, a European Commission Joint Research Centre report, and the
              UMKC Law Review. Served in the West Virginia Army National Guard from 1999 to 2005 as
              a Field Artillery NCO, deployed December 2003 to March 2005 with the 10th Mountain
              Division.
            </p>
            <div className="actions">
              <Link href="/bio" className="btn btn--ghost">
                Full credentials
              </Link>
              <a href={links.profile} className="more" rel="noopener noreferrer">
                Personal profile ↗
              </a>
            </div>
          </div>
        </div>
      </Block>

      <Block n="07" id="insights" label="Insights">
        <header className="head">
          <h2 id="insights-t">Writing that does the work.</h2>
        </header>
        <ul className="cards">
          <li className="card card--lead">
            <p className="label">Briefing · {checkedOn}</p>
            <h3>
              <Link href="/genius-act">The GENIUS Act takes effect January 18, 2027.</Link>
            </h3>
            <p>
              What the statute requires, what the agencies have finalized, what Treasury has only
              proposed, and a short tool that maps your business to the provisions worth raising.
            </p>
            <Link href="/genius-act" className="more">
              Open the stablecoin desk →
            </Link>
          </li>
          {posts.map((post) => (
            <li className="card" key={post.link}>
              <p className="label label--muted">{post.tag}</p>
              <h3>
                <a href={post.link} rel="noopener noreferrer">
                  {post.title}
                </a>
              </h3>
              <p>{post.summary}</p>
              <a href={post.link} className="more" rel="noopener noreferrer">
                Read on Medium ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="after">
          <Link href="/blog" className="more">
            All insights and research →
          </Link>
        </p>
      </Block>

      <Block n="08" id="contact" label="Contact" className="blk--contact">
        <div className="contact">
          <div>
            <h2 id="contact-t">Tell us what you are building—and your timeline.</h2>
            <p className="lede">
              A short note with context is enough to start. We will reply with availability and
              suggested next steps.
            </p>
          </div>
          <ContactForm />
        </div>
      </Block>
    </>
  );
}
