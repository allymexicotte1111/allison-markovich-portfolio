import Image from "next/image";
import type { GalleryItem } from "@/content/caseStudies";

const aspectClass: Record<NonNullable<GalleryItem["aspect"]>, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
};

const platformLabel: Record<GalleryItem["platform"], string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  web: "Web",
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {items.map((item, i) => {
        const hasImage = !!item.src;
        const isClickable = !!item.postUrl;

        const frame = (
          <div
            className={`relative ${aspectClass[item.aspect ?? "portrait"]} bg-ink overflow-hidden`}
          >
            {hasImage ? (
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div
                className={`absolute inset-0 flex items-center justify-center ${
                  i % 3 === 0
                    ? "bg-burnt/80"
                    : i % 3 === 1
                      ? "bg-forest/80"
                      : "bg-ink/90"
                }`}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/70 text-center px-6">
                  Drop image
                  <br />
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            )}
            {/* Platform tag */}
            <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cream bg-ink/70 px-2 py-1">
              {platformLabel[item.platform]}
            </span>
            {isClickable && (
              <span className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cream bg-burnt/90 px-2 py-1">
                View post ↗
              </span>
            )}
          </div>
        );

        const caption = (
          <div className="pt-3 flex flex-col gap-1">
            <span className="font-sans text-ink text-sm leading-snug">
              {item.caption}
            </span>
            {item.stat && (
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-taupe">
                {item.stat}
              </span>
            )}
          </div>
        );

        if (isClickable) {
          return (
            <a
              key={i}
              href={item.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col"
            >
              {frame}
              {caption}
            </a>
          );
        }
        return (
          <div key={i} className="group flex flex-col">
            {frame}
            {caption}
          </div>
        );
      })}
    </div>
  );
}
