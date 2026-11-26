"use client";

import { useState } from "react";
import { VIDEO_URL } from "@/lib/config";
import { parseVideo } from "@/lib/video";

/**
 * Demo video slot. An mp4 plays natively with the poster behind it, a Vimeo player url loads only after a click, a
 * YouTube link is embedded from the no-cookie host and loads lazily. With no url there is a plain poster, and with a url
 * we cannot embed the poster links to it.
 */
export function Video() {
  const video = parseVideo(VIDEO_URL);
  const [on, setOn] = useState(false);
  if (video.kind === "mp4") {
    return <video className="video" src={video.src} poster="/video-poster.png" controls playsInline preload="none" />;
  }
  if (video.kind === "youtube") {
    return (
      <div className="video">
        <iframe
          src={video.src}
          title="Deed demo video"
          allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
          loading="lazy"
        />
      </div>
    );
  }
  if (video.kind === "vimeo") {
    if (on) {
      const src = video.src + (video.src.includes("?") ? "&" : "?") + "autoplay=1";
      return <iframe className="video" src={src} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen title="Deed demo video" />;
    }
    return (
      <button type="button" className="video poster" onClick={() => setOn(true)} aria-label="Play the demo video">
        <span className="play" aria-hidden="true" />
        <span className="poster-cap">
          <span>Watch the demo</span>
        </span>
      </button>
    );
  }
  if (video.href) {
    return (
      <div className="video poster static">
        <span className="play" aria-hidden="true" style={{ opacity: 0.85 }} />
        <span className="poster-cap">
          <a href={video.href} target="_blank" rel="noreferrer">
            Watch the demo
          </a>
        </span>
      </div>
    );
  }
  return (
    <div className="video poster static" role="img" aria-label="Demo video coming soon">
      <span className="play" aria-hidden="true" style={{ opacity: 0.85 }} />
      <span className="poster-cap">
        <span>Demo video coming soon</span>
      </span>
    </div>
  );
}
