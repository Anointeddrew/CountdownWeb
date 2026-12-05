import React, { useEffect, useState } from 'react';

function nextNewYear(now) {
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
}

const pad = (n) => String(n).padStart(2, '0');

// A working demo of the app's core idea: counting down to the next New Year.
export default function LiveCountdown() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const target = nextNewYear(now);
  const total = Math.max(0, Math.floor((target - now) / 1000));
  const parts = [
    { value: Math.floor(total / 86400), label: 'days' },
    { value: pad(Math.floor((total % 86400) / 3600)), label: 'hours' },
    { value: pad(Math.floor((total % 3600) / 60)), label: 'minutes' },
    { value: pad(total % 60), label: 'seconds' },
  ];

  return (
    <figure className="live" aria-label={`Live countdown to New Year ${target.getFullYear()}`}>
      <figcaption className="live-title">
        <span aria-hidden="true">🎆</span> New Year {target.getFullYear()}
      </figcaption>
      <div className="live-grid" role="timer">
        {parts.map((p) => (
          <div className="live-cell" key={p.label}>
            <span className="live-num">{p.value}</span>
            <span className="live-label">{p.label}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
