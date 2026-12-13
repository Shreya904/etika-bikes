import { asset } from "@/lib/site-assets";
import { useEffect, useState } from "react";
import Image from "@/compat/image";
import { cn } from "@/lib/utils";

const YOUTUBE_VIDEO_ID = "sn0kKUfsTuo";

export function TourVideoPlayer({
  thumbnailSrc = asset("/assets/tours/tour.jpg"),
  alt,
  playLabel,
  caption,
  closeLabel,
  iframeTitle,
  className,
}: {
  thumbnailSrc?: string;
  alt: string;
  playLabel: string;
  caption: string;
  closeLabel: string;
  iframeTitle: string;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Clickable Video Thumbnail */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={playLabel}
        className={cn(
          "group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#dfd6c4] bg-neutral-900 text-left shadow-sm transition-shadow hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8233] focus-visible:ring-offset-2 lg:aspect-auto lg:h-full lg:min-h-[460px]",
          className,
        )}
      >
        <Image
          src={thumbnailSrc}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Subtle Scrim for Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15 transition-opacity group-hover:via-black/35"
        />

        {/* Center Play Button — smaller and always visible */}
        <span className="absolute inset-0 z-10 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4d8233] text-white shadow-xl ring-4 ring-white/90 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2f521e] sm:h-16 sm:w-16">
            <svg
              className="ml-0.5 h-6 w-6 sm:h-7 sm:w-7"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </span>
        </span>

        {/* Bottom Caption Bar */}
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 sm:inset-x-6 sm:bottom-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-neutral-950/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#9be074]"
            />
            {playLabel}
          </span>
          <span className="hidden text-xs font-medium text-white/90 sm:inline">
            {caption}
          </span>
        </div>
      </button>

      {/* Expanded Video Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={iframeTitle}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex flex-col bg-neutral-950/95 backdrop-blur-sm"
        >
          {/* Top-Right Close Bar */}
          <div className="flex items-center justify-end border-b border-white/10 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={closeLabel}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-gray-900 transition-colors hover:bg-[#eef5e9] hover:text-[#2f521e]"
            >
              <span>{closeLabel}</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          </div>

          {/* Centered Responsive YouTube Embed */}
          <div className="flex flex-1 items-center justify-center p-4 sm:p-8">
            <div
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15"
            >
              <iframe
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                title={iframeTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
