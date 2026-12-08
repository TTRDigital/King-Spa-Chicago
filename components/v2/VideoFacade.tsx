"use client";

import { useState } from "react";

/**
 * YouTube video behind its own thumbnail: nothing from YouTube loads until the
 * visitor presses play, then the privacy-enhanced player starts in place.
 */
export function VideoFacade({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  return (
    <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 h-full w-full cursor-pointer">
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, not a site image */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
      <span aria-hidden="true" className="absolute inset-0 bg-espresso/35 transition-colors duration-500 group-hover:bg-espresso/20" />
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 flex h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/60 bg-ivory/10 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
    </button>
  );
}
