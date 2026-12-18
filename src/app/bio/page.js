import Link from "next/link";
import { links, papers } from "../../lib/content";

export const metadata = {
  title: "Robert D. Leonhard — Counsel",
  description:
    "Robert D. Leonhard: Pennsylvania attorney, founder of Open Esquire, and General Counsel of CW Digital Funds. Corporate and securities law, digital assets, and regulatory strategy for the on-chain economy.",
  alternates: { canonical: "/bio/" },
};

const practiceRows = [
  [
    "Corporate & securities",
    "Offerings, funds, governance, and commercial transactions. Securities Acts, Investment Company Act, Dodd-Frank.",
  ],
  [
    "Digital assets",
    "Token mechanics, launches, DAOs, governance, and on-chain economics.",
  ],
  [
    "Regulatory strategy",
    "Compliance programs, BSA/KYC, and enforcement questions.",
  ],
  [
    "Technology",
    "Hands-on with Linux, Docker, Python, Solidity, embedded systems, and applied AI.",
  ],
];

const education = [
  [
    "2018",
    "LL.M., Energy & Sustainable Development Law",
    "West Virginia University College of Law",
  ],
  ["2009", "J.D.", "University of Pittsburgh School of Law"],
  ["2007", "Reed Smith Fellowship", "University of Pittsburgh School of Law"],
  ["2003", "B.F.A.", "West Virginia University"],
];

const history = [
  [
    "2019",
    "Open Esquire is conceptualized by legal engineer Ross Campbell and launched out of Bushwick in Brooklyn, NY, creating the first instance of a hybrid LLC/DAO. The firm begins tokenizing products on Uniswap v1, most notably the Uniring, the first to integrate an NFC chip into the blockchain.",
  ],
  [
    "2020",
    "Blockchain usage expands as the world is introduced to NFTs. Open Esquire provides services to dozens of projects across the Ethereum ecosystem.",
  ],
  ["2021", "Rob Leonhard takes leadership of the firm."],
  [
    "2022–present",
    "Open Esquire continues providing clients with legal services integrating AI, programming, and web3 mechanics.",
  ],
];

export default function Bio() {
  return (
    <>
      <div className="oe-titlerow">
        <div>
          <p className="oe-label">Counsel</p>
          <h1 className="oe-title oe-title--page" style={{ marginTop: 14 }}>
            ROBERT D. LEONHARD
          </h1>
        </div>
        <p className="oe-matter">Attorney · Founder, Open Esquire</p>
      </div>

      <dl className="oe-meta" style={{ marginTop: 30 }}>
        <dt>Role</dt>
        <dd>Founder, Open Esquire · General Counsel, CW Digital Funds</dd>
        <dt>Admitted</dt>
        <dd>Pennsylvania</dd>
        <dt>Based</dt>
        <dd>Pittsburgh, Pennsylvania</dd>
        <dt>Profile</dt>
        <dd className="re">
          <a href={links.profile} rel="noopener noreferrer">
            rdleonhard.github.io/rob_profile ↗
          </a>
        </dd>
      </dl>

      <div className="oe-divider" />

      <section aria-labelledby="summary-title">
        <h2 id="summary-title" className="oe-label">
          Summary
        </h2>
        <div className="oe-prose" style={{ marginTop: 12 }}>
          <p>
            Rob Leonhard is a Pennsylvania attorney and the founder of Open
            Esquire, with seventeen-plus years in private practice. He serves as
            General Counsel of CW Digital Funds, a digital-asset investment
            manager, and has acted as outside counsel to more than thirty
            clients across the Ethereum ecosystem on offerings, funds, DAOs,
            governance, commercial transactions, enforcement questions, and
            compliance.
          </p>
          <p>
            He works hands-on with the technology his clients build—Linux,
            Docker, Python, Solidity, embedded systems, and applied AI—and the
            firm’s mission follows from that: to modernize legal services
            through rigorous engineering discipline, clear writing, and
            technology-aware counsel.
          </p>
        </div>
        <div className="oe-callout" style={{ marginTop: 22 }}>
          <ul>
            <li>
              <strong>For founders and funds.</strong> Corporate and securities
              work, digital-asset mechanics, and regulatory strategy—delivered
              as memos you can act on and contracts you can defend.
            </li>
            <li>
              <strong>For anyone evaluating the firm.</strong> The record is
              public: research on SSRN, code on GitHub, and a full personal
              profile, linked below.
            </li>
          </ul>
        </div>
      </section>

      <section className="oe-section" aria-labelledby="practice-title">
        <h2 id="practice-title" className="oe-label">
          I. Practice
        </h2>
        <div className="oe-tablewrap" style={{ marginTop: 16 }}>
          <table className="oe-table">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Scope</th>
              </tr>
            </thead>
            <tbody>
              {practiceRows.map(([area, scope]) => (
                <tr key={area}>
                  <td className="lead">{area}</td>
                  <td>{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="oe-section" aria-labelledby="education-title">
        <h2 id="education-title" className="oe-label">
          II. Education &amp; service
        </h2>
        <div className="oe-tablewrap" style={{ marginTop: 16 }}>
          <table className="oe-table">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Credential</th>
                <th scope="col">Institution</th>
              </tr>
            </thead>
            <tbody>
              {education.map(([year, credential, institution]) => (
                <tr key={credential}>
                  <td className="mono">{year}</td>
                  <td className="lead">{credential}</td>
                  <td>{institution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="oe-p oe-prose" style={{ marginTop: 20 }}>
          <strong>Military service.</strong> West Virginia Army National
          Guard, 1999–2005, Field Artillery, non-commissioned officer (E-5),
          followed by two years in inactive status. Deployed December 2003 –
          March 2005, attached to the 10th Mountain Division: convoy escort
          in Iraq.
        </p>
      </section>

      <section
        id="research"
        className="oe-section"
        aria-labelledby="research-title"
      >
        <h2 id="research-title" className="oe-label">
          III. Research
        </h2>
        <p className="oe-p oe-prose" style={{ marginTop: 12 }}>
          Five working papers on Ethereum, published on SSRN between 2016 and
          2019.
        </p>
        <ol className="oe-points" style={{ marginTop: 20 }}>
          {papers.map((paper) => (
            <li key={paper.id}>
              <div>
                <h3 className="oe-h3">
                  <a href={paper.href} rel="noopener noreferrer">
                    {paper.title}
                  </a>
                </h3>
                <p className="oe-cite" style={{ marginTop: 6 }}>
                  {paper.cite}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="oe-prose" style={{ marginTop: 24 }}>
          <p>
            The papers have been cited in the Journal of Financial Regulation
            (Oxford University Press, 2020), a European Commission Joint
            Research Centre report (2018), the UMKC Law Review, vol. 88 (2019),
            Frontiers in Blockchain, IEEE, and Annual Reviews. A 2024 Imperial
            College survey describes the carbon-credit paper as “probably the
            first published work on combining carbon credit and DLT.”
          </p>
        </div>
      </section>

      <section className="oe-section" aria-labelledby="built-title">
        <h2 id="built-title" className="oe-label">
          IV. Built
        </h2>
        <ol className="oe-points" style={{ marginTop: 16 }}>
          <li>
            <div>
              <h3 className="oe-h3">
                <a href={links.verifier} rel="noopener noreferrer">
                  Open Esquire Verifier ↗
                </a>
              </h3>
              <p className="oe-p">
                A public docket of attorney rulings on AI-presented case law,
                recorded from an ESP32 hardware device.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="oe-h3">
                <a href={links.testament} rel="noopener noreferrer">
                  Testament Network ↗
                </a>
              </h3>
              <p className="oe-p">
                A will clause, an app, and a decentralized network that keep a
                person’s story alive after they’re gone.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="oe-h3">
                <a href={links.github} rel="noopener noreferrer">
                  github.com/rdleonhard ↗
                </a>
              </h3>
              <p className="oe-p">Source for the above and other work.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="oe-section" aria-labelledby="history-title">
        <h2 id="history-title" className="oe-label">
          V. Firm history
        </h2>
        <div className="oe-tablewrap" style={{ marginTop: 16 }}>
          <table className="oe-table">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Note</th>
              </tr>
            </thead>
            <tbody>
              {history.map(([year, note]) => (
                <tr key={year}>
                  <td className="mono">{year}</td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="oe-section" aria-labelledby="next-title">
        <h2 id="next-title" className="oe-label">
          Next step
        </h2>
        <p className="oe-p oe-prose" style={{ marginTop: 12 }}>
          Tell us what you are building and your timeline. A short note with
          context is enough to start.
        </p>
        <div className="oe-actions" style={{ marginTop: 20 }}>
          <Link href="/#contact" className="oe-btn">
            Request a consult
          </Link>
          <a
            href={links.profile}
            rel="noopener noreferrer"
            className="oe-btn oe-btn--ghost"
          >
            Personal profile ↗
          </a>
        </div>
      </section>
    </>
  );
}
