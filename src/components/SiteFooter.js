import Link from "next/link";
import Chain from "./Chain";
import { contactEmail, links } from "../lib/content";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap">
        <Chain />
        <div className="foot-grid">
          <div>
            <span className="wordmark">
              OPEN <span>ESQUIRE</span>
            </span>
            <p className="foot-blurb">
              Attorney-led counsel for teams at the intersection of law, technology, and
              markets—memos you can act on and contracts you can defend.
            </p>
          </div>
          <div>
            <p className="label label--muted">Explore</p>
            <ul className="linklist">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/genius-act">Stablecoin desk</Link></li>
              <li><Link href="/bio">Counsel</Link></li>
              <li><Link href="/blog">Insights</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="label label--muted">Reach us</p>
            <ul className="linklist">
              <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
              <li><a href={links.x} rel="noopener noreferrer">X / @ethlawyer</a></li>
              <li><a href={links.github} rel="noopener noreferrer">GitHub / rdleonhard</a></li>
              <li><a href={links.privacy} rel="noopener noreferrer">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <p className="legal-line">
            <span>© {year} Open Esquire</span>
            <span aria-hidden="true">·</span>
            <span>Attorney Advertising</span>
            <span aria-hidden="true">·</span>
            <span>Pittsburgh, Pennsylvania</span>
          </p>
          <p className="legal-text">
            Attorney Advertising. This website is for informational purposes only and does not
            constitute legal advice. No attorney–client relationship is formed by use of this
            site, by using its tools, or by contacting us through this site; representation begins
            only with a written engagement agreement. Robert D. Leonhard is admitted to practice
            law in Pennsylvania and is responsible for the content of this site. No representation
            is made regarding certification as a specialist by the Pennsylvania Supreme Court.
            Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
