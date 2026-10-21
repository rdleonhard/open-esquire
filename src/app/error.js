"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="oe-status-page">
      <p className="oe-label">Error</p>
      <h1 className="oe-title oe-title--page">SOMETHING WENT WRONG</h1>
      <p className="oe-p">
        This page hit an unexpected error. You can try again or return home.
      </p>
      <div className="oe-actions">
        <button type="button" onClick={() => reset()} className="oe-btn">
          Try again
        </button>
        <Link href="/" className="oe-btn oe-btn--ghost">
          Home
        </Link>
      </div>
    </div>
  );
}
