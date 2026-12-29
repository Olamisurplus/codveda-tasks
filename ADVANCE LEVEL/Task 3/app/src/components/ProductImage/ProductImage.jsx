import "./ProductImage.css";

/**
 * The single `<img>` renderer behind the commerce components.
 *
 * - Always emits explicit `width`/`height` when the caller knows the intrinsic
 *   size, which is what stops the layout shifting while the image decodes.
 * - `decoding="async"` by default so decode work stays off the main thread;
 *   callers can pass `decoding="sync"` for the hero.
 * - `priority` maps to `fetchpriority="high"` and flips `loading` to `eager`.
 * - Passing `sources` wraps the image in `<picture>`, so a catalogue can offer
 *   `image/avif` + `image/webp` and let the browser pick. Without `sources` no
 *   wrapper element is rendered, so existing markup and layout are unchanged.
 *
 * Attribute note: `fetchpriority` is written in lowercase on purpose. React 18
 * forwards it as-is, while `fetchPriority` (React 19 spelling) warns in 18.
 */
export default function ProductImage({
  src,
  alt = "",
  width,
  height,
  sources,
  sizes,
  srcSet,
  className,
  loading,
  decoding = "async",
  priority = false,
  ...rest
}) {
  const image = (
    <img
      className={className}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      srcSet={srcSet}
      loading={loading ?? (priority ? "eager" : "lazy")}
      decoding={decoding}
      fetchpriority={priority ? "high" : undefined}
      {...rest}
    />
  );

  if (!sources || !sources.length) return image;

  return (
    <picture className="sg-picture">
      {sources.map((source) => (
        <source
          key={`${source.type ?? "source"}-${source.srcSet ?? source.src}`}
          type={source.type}
          srcSet={source.srcSet ?? source.src}
          sizes={source.sizes ?? sizes}
          media={source.media}
        />
      ))}
      {image}
    </picture>
  );
}
