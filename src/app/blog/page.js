import Link from "next/link";
import { papers } from "../../lib/content";

export const metadata = {
  title: "Insights",
  description:
    "Selected writing from Open Esquire on law, technology, Web3, and emerging markets, plus the firm’s research papers on Ethereum.",
  alternates: { canonical: "/blog/" },
};

const posts = [
  {
    title: "Autonomous Lawyering Using OpenLaw",
    summary:
      "Ethics, scale, and what autonomy could look like in a world with open networks.",
    link: "https://medium.com/@openlawesq/autonomous-lawyering-using-openlaw-dad9c604975b",
    tag: "Strategy",
  },
  {
    title: "Uniswag: Selling Products on Uniswap",
    summary:
      "A practical look at tokenized products and AMM mechanics for real commerce.",
    link: "https://medium.com/@openlawesq/uniswag-selling-products-on-uniswap-f2d4fb25f82f",
    tag: "Web3",
  },
];

export default function Blog() {
  return (
    <>
      <div className="oe-titlerow">
        <div>
          <p className="oe-label">Writing</p>
          <h1 className="oe-title oe-title--page" style={{ marginTop: 14 }}>
            INSIGHTS
          </h1>
        </div>
        <p className="oe-matter">Selected publications and notes</p>
      </div>
      <p className="oe-lede" style={{ marginTop: 22 }}>
        Writing on law, technology, and emerging markets, aimed at founders,
        builders, and practitioners. A few representative pieces; more available
        upon request.
      </p>

      <div className="oe-divider" />

      <div className="oe-grid-aside">
        <div>
          <section aria-labelledby="essays-title">
            <h2 id="essays-title" className="oe-label">
              I. Essays
            </h2>
            <ol className="oe-points" style={{ marginTop: 16 }}>
              {posts.map((post) => (
                <li key={post.link}>
                  <div>
                    <p className="oe-cite">{post.tag}</p>
                    <h3 className="oe-h3" style={{ marginTop: 4 }}>
                      <a href={post.link} rel="noopener noreferrer">
                        {post.title} ↗
                      </a>
                    </h3>
                    <p className="oe-p">{post.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="research"
            className="oe-section"
            aria-labelledby="research-title"
          >
            <h2 id="research-title" className="oe-label">
              II. Research
            </h2>
            <p className="oe-p oe-prose" style={{ marginTop: 12 }}>
              Five working papers on Ethereum, published on SSRN between 2016
              and 2019 and cited in the Journal of Financial Regulation, a
              European Commission Joint Research Centre report, the UMKC Law
              Review, Frontiers in Blockchain, IEEE, and Annual Reviews.
            </p>
            <ol className="oe-points" style={{ marginTop: 20 }}>
              {papers.map((paper) => (
                <li key={paper.id}>
                  <div>
                    <h3 className="oe-h3">
                      <a href={paper.href} rel="noopener noreferrer">
                        {paper.title} ↗
                      </a>
                    </h3>
                    <p className="oe-cite" style={{ marginTop: 6 }}>
                      {paper.cite}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside aria-labelledby="apply-title">
          <p className="oe-label oe-label--muted">Need help applying this?</p>
          <h2 id="apply-title" className="oe-h2" style={{ fontSize: 22 }}>
            Turn insight into action.
          </h2>
          <p className="oe-small" style={{ marginTop: 12 }}>
            If a piece relates to your situation, send a short note with your
            timeline and context. We’ll respond with next steps.
          </p>
          <div className="oe-actions" style={{ marginTop: 20 }}>
            <Link href="/#contact" className="oe-btn oe-btn--ghost">
              Request a consult
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
