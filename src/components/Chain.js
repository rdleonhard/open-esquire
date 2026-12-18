"use client";

import { useCallback, useEffect, useState } from "react";

const GENESIS = "0".repeat(64);
const short = (hash) => `0x${hash.slice(0, 6)}…${hash.slice(-4)}`;

async function sha256(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function textOf(element) {
  const copy = element.cloneNode(true);
  copy.querySelectorAll("[data-nohash]").forEach((node) => node.remove());
  return copy.textContent.replace(/\s+/g, " ").trim();
}

async function hashPage() {
  const out = [];
  let previous = GENESIS;
  for (const element of document.querySelectorAll("[data-block]")) {
    const hash = await sha256(`${previous}\n${textOf(element)}`);
    out.push({ n: element.dataset.block, label: element.dataset.label ?? "", hash });
    previous = hash;
  }
  return out;
}

// Hashes every [data-block] section in the visitor's browser and chains each to the one before it.
export default function Chain() {
  const [recorded, setRecorded] = useState([]);
  const [current, setCurrent] = useState([]);
  const [tampered, setTampered] = useState(false);
  const [canTamper, setCanTamper] = useState(false);

  const paint = useCallback((sealed, live) => {
    live.forEach((block, index) => {
      const chip = document.querySelector(`[data-hash-for="${block.n}"]`);
      if (!chip) return;
      chip.textContent = short(block.hash);
      chip.dataset.state = sealed[index]?.hash === block.hash ? "sealed" : "broken";
    });
  }, []);

  useEffect(() => {
    if (!window.crypto?.subtle) return undefined;
    let alive = true;
    hashPage().then((blocks) => {
      if (!alive) return;
      setRecorded(blocks);
      setCurrent(blocks);
      setCanTamper(Boolean(document.querySelector("[data-tamper]")));
      paint(blocks, blocks);
    });
    return () => {
      alive = false;
    };
  }, [paint]);

  async function toggle() {
    const target = document.querySelector("[data-tamper]");
    if (!target) return;
    const next = !tampered;
    target.textContent = next ? target.dataset.tamper : target.dataset.original;
    target.dataset.changed = next ? "true" : "false";
    const blocks = await hashPage();
    setTampered(next);
    setCurrent(blocks);
    paint(recorded, blocks);
  }

  if (recorded.length === 0) return null;
  const root = current[current.length - 1]?.hash ?? "";
  const firstBroken = current.findIndex((block, index) => recorded[index]?.hash !== block.hash);
  const brokenCount = firstBroken === -1 ? 0 : current.length - firstBroken;

  return (
    <section className="chain" id="integrity" aria-labelledby="integrity-t">
      <div className="chain-copy">
        <p className="label">Integrity</p>
        <h2 id="integrity-t">This page is a hash chain.</h2>
        <p>
          Each section above was hashed with SHA-256 in your browser and chained to the section
          before it, the way blocks are chained on a ledger. Nothing here is written to a
          blockchain. It is a demonstration of something we care about: in a record that matters,
          one changed character changes everything after it.
        </p>
        {canTamper ? (
          <div className="chain-demo">
            <button type="button" className="btn btn--ghost" onClick={toggle} aria-pressed={tampered}>
              {tampered ? "Restore the original" : "Change one character in block 03"}
            </button>
            <p className="fine" aria-live="polite">
              {tampered
                ? `In block 03, the letter O in “Offerings” is now a zero. You would not catch it by eye. ${brokenCount} of ${current.length} seals no longer match.`
                : "It swaps a single letter for a look-alike. Watch the seals."}
            </p>
          </div>
        ) : null}
      </div>
      <div className="chain-ledger">
        <ol>
          {current.map((block, index) => {
            const broken = recorded[index]?.hash !== block.hash;
            return (
              <li key={block.n} data-state={broken ? "broken" : "sealed"}>
                <span className="chain-n">{block.n}</span>
                <span className="chain-l">{block.label}</span>
                <code>{short(block.hash)}</code>
                <span className="chain-s">{broken ? "broken" : "sealed"}</span>
              </li>
            );
          })}
        </ol>
        <p className="chain-root" data-state={brokenCount ? "broken" : "sealed"}>
          <span>Page root</span>
          <code>0x{root}</code>
        </p>
      </div>
    </section>
  );
}
