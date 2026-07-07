"use client";

import { useState } from "react";

// Plain <img> (not next/image) because photo URLs can point at any host.
export default function DogPhoto({
  src,
  alt,
  className,
}: {
  src: string | null;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-biscuit text-fawn ${className}`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-14 w-14">
          <path d="M4.5 9.5c-1 0-2 .8-2 2 0 .7.3 1.3.9 1.7l1.8 1.2c.3.2.5.5.6.9l.7 3.7c.1.6.6 1 1.2 1h8.6c.6 0 1.1-.4 1.2-1l.7-3.7c.1-.4.3-.7.6-.9l1.8-1.2c.6-.4.9-1 .9-1.7 0-1.2-1-2-2-2h-2.2l-1.4-3.4A2 2 0 0 0 14 4.8H10a2 2 0 0 0-1.9 1.3L6.7 9.5H4.5Zm5.5 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
        </svg>
        <span className="font-display text-sm">No photo yet</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
