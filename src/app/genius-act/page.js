import Link from "next/link";
import Block from "../../components/Block";
import Countdown from "../../components/Countdown";
import Guilloche from "../../components/Guilloche";
import Spotter from "../../components/Spotter";
import { authorities, checkedOn, dates, proposed, statute, tracker } from "../../lib/genius";

export const metadata = {
  title: "Stablecoin desk — the GENIUS Act",
  description:
    "The GENIUS Act takes effect January 18, 2027. A rule tracker, a plain-language briefing with citations, and a short tool that maps a stablecoin business to the provisions worth raising with counsel.",
  alternates: { canonical: "/genius-act/" },
};

export default function GeniusAct() {
  return (
    <>
      <section className="hero hero--page" data-block="01" data-label="Stablecoin desk" aria-labelledby="desk-t">
        <Guilloche ax={0.84} ay={0.42} scale={0.4} />
        <div className="wrap hero-in">
          <p className="blk-meta" data-nohash>
            <span className="label">Block 01 — Stablecoin desk</span>
            <a className="hash" href="#integrity" data-hash-for="01" title="SHA-256 of this section">
              0x······
            </a>
          </p>
          <h1 id="desk-t">
            The <em>GENIUS Act</em> takes effect January 18, 2027.
          </h1>
          <p className="lede">
            From that date, issuing a payment stablecoin in the United States is a licensed
            activity. Eighteen months later, exchanges, custodians, and payment platforms may offer
            only stablecoins from licensed issuers. Here is where the law stands and which parts of
            it are worth raising with counsel.
          </p>
          <div className="clocks">
            <div>
              <Countdown
                to={dates.effective}
                lead="Issuance limits take effect in"
                fallback="Issuance limits take effect January 18, 2027."
                passed="Issuance limits have been in effect since January 18, 2027."
              />
            </div>
            <div>
              <Countdown
                to={dates.offerSale}
                lead="Offer-and-sale limits begin in"
                fallback="Offer-and-sale limits begin July 18, 2028."
                passed="Offer-and-sale limits have applied since July 18, 2028."
              />
            </div>
          </div>
        </div>
      </section>

      <Block n="02" id="spotter" label="Issue spotter">
        <header className="head">
          <h2 id="spotter-t">Which provisions reach you?</h2>
          <p className="lede">
            Five questions. The answer is a list of statutory provisions and proposed rules to
            raise with counsel, each with its citation.
          </p>
        </header>
        <Spotter />
      </Block>

      <Block n="03" id="tracker" label="Rule tracker">
        <header className="head">
          <h2 id="tracker-t">Where each rule stands.</h2>
          <p className="lede">
            Two agencies have finished. Treasury, which defines who may issue, offer, and sell, has
            not. Status checked {checkedOn}.
          </p>
        </header>
        <div className="tablewrap">
          <table className="tracker">
            <thead>
              <tr>
                <th scope="col">Agency</th>
                <th scope="col">Rule</th>
                <th scope="col">Status</th>
                <th scope="col">Citation</th>
              </tr>
            </thead>
            <tbody>
              {tracker.map((row) => (
                <tr key={row.cite}>
                  <td className="lead">{row.agency}</td>
                  <td>
                    {row.rule}
                    <span>{row.detail}</span>
                  </td>
                  <td>
                    <span className={`tag ${row.status === "Final" ? "tag--final" : ""}`}>{row.status}</span>
                  </td>
                  <td className="cite">
                    <a href={row.href} rel="noopener noreferrer">
                      {row.cite} ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block n="04" id="statute" label="The statute">
        <header className="head">
          <h2 id="statute-t">What the statute does, whatever the rules say.</h2>
          <p className="lede">
            These come from the Act itself, Public Law 119-27. No pending rulemaking changes them.
          </p>
        </header>
        <ol className="points">
          {statute.map((point) => (
            <li key={point.cite}>
              <h3>{point.t}</h3>
              <p>{point.d}</p>
              <p className="cite">{point.cite}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block n="05" id="proposed" label="Proposed rules">
        <header className="head">
          <h2 id="proposed-t">What Treasury has proposed, and has not finalized.</h2>
          <p className="lede">
            Treasury’s proposal supplies the working definitions. It may change before it is final.
          </p>
        </header>
        <ol className="points points--proposed">
          {proposed.map((point) => (
            <li key={point.cite}>
              <h3>{point.t}</h3>
              <p>{point.d}</p>
              <p className="cite">{point.cite} · 91 FR 53368</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block n="06" id="authorities" label="Authorities">
        <div className="closing">
          <div>
            <h2 id="authorities-t">Read the sources.</h2>
            <ul className="authorities">
              {authorities.map((item) => (
                <li key={item.href}>
                  <a href={item.href} rel="noopener noreferrer">
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <aside>
            <p className="label">Next step</p>
            <h3>Planning for January 18?</h3>
            <p>
              Send a short note about what you issue, list, or build, and your timeline. We will
              reply with availability and suggested next steps.
            </p>
            <div className="actions">
              <Link href="/#contact" className="btn">
                Request a consult
              </Link>
            </div>
            <p className="fine">
              This page describes a federal statute, final rules, and proposed rules as of{" "}
              {checkedOn}. Proposed rules may change. It is general information, not legal advice
              for any particular business.
            </p>
          </aside>
        </div>
      </Block>
    </>
  );
}
