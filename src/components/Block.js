// A numbered section of the page's hash chain. `label` names it in the ledger;
// the chip is filled in by <Chain /> once the browser has hashed the section.
export default function Block({ n, id, label, className = "", children, bare = false }) {
  return (
    <section id={id} className={`blk ${className}`} data-block={n} data-label={label} aria-labelledby={`${id}-t`}>
      <div className="wrap">
        {bare ? null : (
          <p className="blk-meta" data-nohash>
            <span className="label">Block {n} — {label}</span>
            <a className="hash" href="#integrity" data-hash-for={n} title="SHA-256 of this section, chained to the one before it">
              0x······
            </a>
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
