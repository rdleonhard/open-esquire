import Image from "next/image";
import Link from "next/link";
import Block from "../../components/Block";
import Guilloche from "../../components/Guilloche";
import { baiz, citedIn, links, papers } from "../../lib/content";

export const metadata = {
  title: "Robert D. Leonhard — Counsel",
  description:
    "Robert D. Leonhard: Pennsylvania attorney, lead counsel at Open Esquire, and General Counsel of CW Digital Funds. Corporate and securities law, digital assets, and regulatory strategy for the on-chain economy.",
  alternates: { canonical: "/bio/" },
};

const practiceRows = [
  ["Corporate & securities", "Offerings, funds, governance, and commercial transactions. Securities Acts, Investment Company Act, Dodd-Frank."],
  ["Digital assets", "Token mechanics, launches, DAOs, governance, and on-chain economics."],
  ["Payment stablecoins", "Issuance, listing, and program questions under the GENIUS Act."],
  ["Regulatory strategy", "Compliance programs, BSA/KYC, and enforcement questions."],
  ["Technology", "Hands-on with Linux, Docker, Python, Solidity, embedded systems, and applied AI."],
];

const record = [
  ["1999–2005", "West Virginia Army National Guard", "Field Artillery, non-commissioned officer (E-5), followed by two years in inactive status. Deployed December 2003 – March 2005, attached to the 10th Mountain Division: convoy escort in Iraq."],
  ["2003", "B.F.A.", "West Virginia University"],
  ["2007", "Reed Smith Fellowship", "University of Pittsburgh School of Law"],
  ["2009", "J.D.", "University of Pittsburgh School of Law"],
  ["2018", "LL.M., Energy & Sustainable Development Law", "West Virginia University College of Law"],
];

const built = [
  {
    title: "Open Esquire Verifier",
    href: links.verifier,
    body: "A public docket of attorney rulings on AI-presented case law, recorded from an ESP32 hardware device.",
  },
  {
    title: "Testament Network",
    href: links.testament,
    body: "A will clause, an app, and a decentralized network that keep a person’s story alive after they’re gone.",
  },
  {
    title: "github.com/rdleonhard",
    href: links.github,
    body: "Source for the above and other work.",
  },
];

const history = [
  ["2019", "Open Esquire is conceptualized by legal engineer Ross Campbell and launched out of Bushwick in Brooklyn, NY, organized as a hybrid LLC/DAO. The firm begins tokenizing products on Uniswap v1, most notably the Uniring, which integrated an NFC chip with the blockchain."],
  ["2020", "Blockchain usage expands as the world is introduced to NFTs. Open Esquire provides services to dozens of projects across the Ethereum ecosystem."],
  ["2021", "Rob Leonhard takes leadership of the firm."],
  ["2022–present", "Open Esquire continues providing clients with legal services integrating AI, programming, and web3 mechanics."],
];

export default function Bio() {
  return (
    <>
      <section className="hero hero--page hero--bio" data-block="01" data-label="Counsel" aria-labelledby="bio-t">
        <Guilloche ax={0.8} ay={0.46} scale={0.42} />
        <div className="wrap hero-in bio-top">
          <div>
            <p className="blk-meta" data-nohash>
              <span className="label">Block 01 — Counsel</span>
              <a className="hash" href="#integrity" data-hash-for="01" title="SHA-256 of this section">
                0x······
              </a>
            </p>
            <h1 id="bio-t">Robert D. Leonhard</h1>
            <p className="lede">
              Rob Leonhard is a Pennsylvania attorney with seventeen-plus years in private
              practice. He leads Open Esquire and serves as General Counsel of CW Digital Funds, a
              digital-asset investment manager.
            </p>
            <dl className="meta">
              <div><dt>Admitted</dt><dd>Pennsylvania</dd></div>
              <div><dt>Based</dt><dd>Pittsburgh, Pennsylvania</dd></div>
              <div>
                <dt>Profile</dt>
                <dd>
                  <a href={links.profile} rel="noopener noreferrer">Personal&nbsp;profile&nbsp;↗</a>
                </dd>
              </div>
            </dl>
          </div>
          <figure className="counsel-fig">
            <Image src="/counsel.jpg" alt="Robert D. Leonhard" width={720} height={1518} priority unoptimized />
          </figure>
        </div>
      </section>

      <Block n="02" id="summary" label="Summary">
        <div className="prose">
          <h2 id="summary-t">Counsel who works in the technology.</h2>
          <p>
            He has acted as outside counsel to more than thirty clients across the Ethereum
            ecosystem on offerings, funds, DAOs, governance, commercial transactions, enforcement
            questions, and compliance.
          </p>
          <p>
            He works hands-on with the technology his clients build—Linux, Docker, Python,
            Solidity, embedded systems, and applied AI—and the firm’s mission follows from that: to
            modernize legal services through rigorous engineering discipline, clear writing, and
            technology-aware counsel.
          </p>
        </div>
        <ul className="rows rows--tight">
          {practiceRows.map(([area, scope]) => (
            <li className="row" key={area}>
              <h3>{area}</h3>
              <div><p>{scope}</p></div>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="03" id="research" label="Research">
        <header className="head">
          <h2 id="research-t">Five papers on Ethereum, 2016–2019.</h2>
        </header>
        <figure className="quote">
          <blockquote>“{baiz.quote}”</blockquote>
          <figcaption>
            <a href={baiz.href} rel="noopener noreferrer">{baiz.source} ↗</a>
          </figcaption>
        </figure>
        <ul className="rows rows--tight rows--dated">
          {papers.map((paper) => (
            <li className="row" key={paper.id}>
              <span className="row-date">{paper.year}</span>
              <h3>
                <a href={paper.href} rel="noopener noreferrer">{paper.title}</a>
              </h3>
              <div><p className="cite">{paper.cite}</p></div>
            </li>
          ))}
        </ul>
        <p className="after">
          <span className="label label--muted">Cited in</span> {citedIn.join(" · ")}.{" "}
          <a href={links.researchgate} className="more" rel="noopener noreferrer">Citations on ResearchGate ↗</a>
        </p>
      </Block>

      <Block n="04" id="background" label="Education & service">
        <header className="head">
          <h2 id="background-t">Education and service.</h2>
        </header>
        <ul className="rows rows--tight rows--dated">
          {record.map(([year, what, where]) => (
            <li className="row" key={what}>
              <span className="row-date">{year}</span>
              <h3>{what}</h3>
              <div><p>{where}</p></div>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="05" id="built" label="Built">
        <header className="head">
          <h2 id="built-t">Built, and public.</h2>
        </header>
        <ul className="cards">
          {built.map((item) => (
            <li className="card" key={item.href}>
              <h3>
                <a href={item.href} rel="noopener noreferrer">{item.title}</a>
              </h3>
              <p>{item.body}</p>
              <a href={item.href} className="more" rel="noopener noreferrer">Open ↗</a>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="06" id="history" label="Firm history">
        <header className="head">
          <h2 id="history-t">Open Esquire, since 2019.</h2>
        </header>
        <ul className="rows rows--tight rows--dated">
          {history.map(([year, note]) => (
            <li className="row row--wide" key={year}>
              <span className="row-date">{year}</span>
              <div><p>{note}</p></div>
            </li>
          ))}
        </ul>
        <div className="actions after">
          <Link href="/#contact" className="btn">Request a consult</Link>
          <a href={links.profile} rel="noopener noreferrer" className="btn btn--ghost">Personal profile ↗</a>
        </div>
      </Block>
    </>
  );
}
