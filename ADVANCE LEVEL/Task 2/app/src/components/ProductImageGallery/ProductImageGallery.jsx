import { useCallback, useId, useRef, useState } from "react";

import cx from "../../lib/cx.js";
import { ChevronLeft, ChevronRight, Zoom } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./ProductImageGallery.css";

/**
 * Product gallery: one large image plus a thumbnail strip.
 *
 * - Thumbnails are real buttons with aria-pressed, so each image is one tab stop
 *   and the selected one is announced.
 * - Arrow keys / Home / End move between images when the strip has focus.
 * - The main image keeps a descriptive alt; a counter tells sighted users where
 *   they are without exposing the numbers twice to screen readers.
 */
export default function ProductImageGallery({
  images = [],
  activeIndex,
  onChange,
  thumbnails = "bottom",
  altFallback = "Product photo",
  showCounter = true,
  priority = false,
  onZoom,
  className,
  ...rest
}) {
  const [internalIndex, setInternalIndex] = useState(0);
  const isControlled = activeIndex !== undefined;
  const index = Math.min(Math.max(isControlled ? activeIndex : internalIndex, 0), Math.max(images.length - 1, 0));
  const current = images[index];
  const thumbRefs = useRef([]);
  const id = useId();

  const select = useCallback(
    (next) => {
      const clamped = Math.min(Math.max(next, 0), images.length - 1);
      if (!isControlled) setInternalIndex(clamped);
      onChange?.(clamped);
    },
    [images.length, isControlled, onChange]
  );

  if (!images.length) return null;

  const handleThumbKeyDown = (event) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = images.length - 1;

    next = (next + images.length) % images.length;
    select(next);
    thumbRefs.current[next]?.focus();
  };

  return (
    <div
      className={cx("sg-gallery", `sg-gallery--thumbs-${thumbnails}`, className)}
      {...rest}
    >
      <figure className="sg-gallery__stage">
        <img
          key={current.src}
          className="sg-gallery__image"
          src={current.src}
          alt={current.alt || altFallback}
          width={current.width}
          height={current.height}
          sizes={current.sizes}
          srcSet={current.srcSet}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchpriority={priority ? "high" : undefined}
        />

        {onZoom ? (
          <button type="button" className="sg-gallery__zoom" onClick={() => onZoom(index)}>
            <Zoom size={16} />
            <span className="sg-srOnly">Zoom image</span>
          </button>
        ) : null}

        {images.length > 1 ? (
          <>
            <button
              type="button"
              className="sg-gallery__arrow sg-gallery__arrow--prev"
              onClick={() => select(index - 1)}
              disabled={index === 0}
              aria-label="Previous image"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              className="sg-gallery__arrow sg-gallery__arrow--next"
              onClick={() => select(index + 1)}
              disabled={index === images.length - 1}
              aria-label="Next image"
            >
              <ChevronRight size={17} />
            </button>
          </>
        ) : null}

        {showCounter && images.length > 1 ? (
          <figcaption className="sg-gallery__counter">
            <span aria-hidden="true">
              {index + 1} / {images.length}
            </span>
            <span className="sg-srOnly">
              Image {index + 1} of {images.length}
            </span>
          </figcaption>
        ) : null}
      </figure>

      {images.length > 1 ? (
        <div className="sg-gallery__thumbs">
          <ul
            className="sg-gallery__thumbList"
            id={`${id}-thumbs`}
            aria-label="Product images"
            onKeyDown={handleThumbKeyDown}
          >
            {images.map((image, thumbIndex) => (
              <li key={image.src + thumbIndex}>
                <button
                  ref={(node) => {
                    thumbRefs.current[thumbIndex] = node;
                  }}
                  type="button"
                  className={cx("sg-gallery__thumb", thumbIndex === index && "is-active")}
                  aria-pressed={thumbIndex === index}
                  aria-label={image.alt || `Show image ${thumbIndex + 1}`}
                  tabIndex={thumbIndex === index ? 0 : -1}
                  onClick={() => select(thumbIndex)}
                >
                  <img
                    src={image.thumb || image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
