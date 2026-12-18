import Image from "next/image";
import Link from "next/link";
import SiteNav from "./SiteNav";
import { tagline } from "../lib/content";

export default function SiteHeader() {
  return (
    <header className="top">
      <div className="top-in">
        <Link href="/" className="brand" aria-label="Open Esquire — home">
          <Image src="/seal.png" alt="" width={40} height={40} className="brand-seal" priority unoptimized />
          <span className="brand-text">
            <span className="wordmark">
              OPEN <span>ESQUIRE</span>
            </span>
            <span className="brand-tag">{tagline}</span>
          </span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
