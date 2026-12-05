import type { Img } from "@/content/site";

type Props = {
  image: Img;
  /** optional art-directed portrait crop used below `md` (768px) */
  portrait?: Img;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  alt?: string;
};

const srcset = (i: Img) => i.widths.map((w) => `/media/${i.name}-${w}.webp ${w}w`).join(", ");
const largest = (i: Img) => i.widths[i.widths.length - 1];

/**
 * Responsive, art-directed picture. Width/height are set from the intrinsic
 * ratio so the browser reserves space and nothing shifts while loading.
 */
export default function Pic({ image, portrait, sizes, className, imgClassName, priority, alt }: Props) {
  const w = largest(image);
  const h = Math.round(w / image.ratio);
  return (
    <picture className={className}>
      {portrait && <source media="(max-width: 767px)" srcSet={srcset(portrait)} sizes="100vw" />}
      <img
        src={`/media/${image.name}-${image.widths[Math.min(1, image.widths.length - 1)]}.webp`}
        srcSet={srcset(image)}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt ?? image.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={imgClassName}
      />
    </picture>
  );
}
