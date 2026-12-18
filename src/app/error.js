"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="wrap status-page">
      <p className="label">Error</p>
      <h1>Something went wrong.</h1>
      <p className="lede">This page hit an unexpected error. You can try again or return home.</p>
      <div className="actions">
        <button type="button" onClick={() => reset()} className="btn">
          Try again
        </button>
        <Link href="/" className="btn btn--ghost">
          Home
        </Link>
      </div>
    </div>
  );
}
