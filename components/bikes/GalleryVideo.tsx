"use client";

import { useState } from "react";

/**
 * A gallery film shown in its own proportions: the frame starts at 16:9 and takes the
 * film's real shape once the browser has read it, so nothing is ever cropped.
 */
export function GalleryVideo({
  src,
  label,
  fallback,
}: {
  src: string;
  label: string;
  fallback: string;
}) {
  const [ratio, setRatio] = useState(16 / 9);

  return (
    <video
      className="block w-full bg-secondary-900 object-contain"
      style={{ aspectRatio: ratio }}
      controls
      playsInline
      preload="metadata"
      aria-label={label || undefined}
      onLoadedMetadata={(event) => {
        const { videoWidth, videoHeight } = event.currentTarget;
        if (videoWidth > 0 && videoHeight > 0) setRatio(videoWidth / videoHeight);
      }}
    >
      <source src={src} />
      {fallback}
    </video>
  );
}
