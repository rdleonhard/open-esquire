"use client";

import { useEffect, useState } from "react";

const pad = (value) => String(value).padStart(2, "0");

// Counts down to `to`; before the browser takes over (and once the date has passed) it shows `fallback`.
export default function Countdown({ to, lead, fallback, passed }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  if (now === null) return <span className="count count--static" data-nohash>{fallback}</span>;
  const left = new Date(to).getTime() - now;
  if (left <= 0) return <span className="count count--static" data-nohash>{passed ?? fallback}</span>;

  const s = Math.floor(left / 1000);
  const parts = [
    [Math.floor(s / 86400), "days"],
    [pad(Math.floor((s % 86400) / 3600)), "hrs"],
    [pad(Math.floor((s % 3600) / 60)), "min"],
    [pad(s % 60), "sec"],
  ];
  return (
    <span className="count" data-nohash>
      {lead ? <span className="count-lead">{lead}</span> : null}
      <span className="count-cells" role="timer" aria-label={`${parts[0][0]} days remaining`}>
        {parts.map(([value, unit]) => (
          <span className="count-cell" key={unit}>
            <span className="count-n">{value}</span>
            <span className="count-u">{unit}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
