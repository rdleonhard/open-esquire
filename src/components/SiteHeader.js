import Image from "next/image";
import Link from "next/link";
import SiteNav from "./SiteNav";
import { tagline } from "../lib/content";

export default function SiteHeader() {
  return (
    <header>
      <div className="oe-letterhead">
        <Link href="/" className="oe-brand">
          <Image
            src="/seal.png"
            alt=""
            width={52}
            height={52}
            className="oe-seal"
            priority
            unoptimized
          />
          <span className="oe-brand-text">
            <span className="oe-wordmark">
              OPEN <span>ESQUIRE</span>
            </span>
            <span className="oe-tagline" aria-label={tagline}>
              {tagline}
            </span>
          </span>
        </Link>
        <SiteNav />
      </div>
      <div className="oe-rule" />
    </header>
  );
}
