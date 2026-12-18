import Link from "next/link";
import Block from "../../components/Block";
import Guilloche from "../../components/Guilloche";
import { citedIn, papers, posts } from "../../lib/content";
import { checkedOn } from "../../lib/genius";

export const metadata = {
  title: "Insights",
  description:
    "Selected writing from Open Esquire on law, technology, Web3, and emerging markets, plus the firm’s research papers on Ethereum.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  return (
    <>
      <section className="hero hero--page" data-block="01" data-label="Insights" aria-labelledby="insights-t">
        <Guilloche ax={0.86} ay={0.4} scale={0.38} />
        <div className="wrap hero-in">
          <p className="blk-meta" data-nohash>
            <span className="label">Block 01 — Insights</span>
            <a className="hash" href="#integrity" data-hash-for="01" title="SHA-256 of this section">
              0x······
            </a>
          </p>
          <h1 id="insights-t">Insights.</h1>
          <p className="lede">
            Writing on law, technology, and emerging markets, aimed at founders, builders, and
            practitioners. A few representative pieces; more available upon request.
          </p>
        </div>
      </section>

      <Block n="02" id="briefings" label="Briefings & essays">
        <ul className="cards">
          <li className="card card--lead">
            <p className="label">Briefing · {checkedOn}</p>
            <h2 id="briefings-t">
              <Link href="/genius-act">The GENIUS Act takes effect January 18, 2027.</Link>
            </h2>
            <p>
              What the statute requires, what the agencies have finalized, what Treasury has only
              proposed, and a short tool that maps your business to the provisions worth raising.
            </p>
            <Link href="/genius-act" className="more">Open the stablecoin desk →</Link>
          </li>
          {posts.map((post) => (
            <li className="card" key={post.link}>
              <p className="label label--muted">{post.tag}</p>
              <h3>
                <a href={post.link} rel="noopener noreferrer">{post.title}</a>
              </h3>
              <p>{post.summary}</p>
              <a href={post.link} className="more" rel="noopener noreferrer">Read on Medium ↗</a>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="03" id="research" label="Research">
        <header className="head">
          <h2 id="research-t">Five working papers on Ethereum.</h2>
          <p className="lede">
            Published on SSRN between 2016 and 2019 and cited in {citedIn.slice(0, 3).join(", ")},
            {" "}Frontiers in Blockchain, IEEE, and Annual Reviews.
          </p>
        </header>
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
        <div className="actions after">
          <Link href="/#contact" className="btn">Request a consult</Link>
        </div>
      </Block>
    </>
  );
}
