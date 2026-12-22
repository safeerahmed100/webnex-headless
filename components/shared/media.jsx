"use client";

/**
 * Animations used to be GIFs (some over 20 MB). They are now short looping
 * videos, which are 20–100× smaller. These components show a silent looping
 * <video> when the file is a video and the usual image otherwise, so a picture
 * chosen in WordPress still works in the same place.
 *
 * Videos start loading only when they come near the screen, unless the image
 * was marked `priority` (above the fold).
 */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const VIDEO = /\.(mp4|webm|mov)(\?.*)?$/i;

export function isVideo(src) {
  return typeof src === "string" && VIDEO.test(src);
}

// Image-only props that a <video> must not receive.
const IMAGE_ONLY = new Set([
  "priority",
  "quality",
  "sizes",
  "placeholder",
  "blurDataURL",
  "unoptimized",
  "loader",
  "loading",
  "decoding",
  "fetchPriority",
  "srcSet",
  "onLoadingComplete",
  "overrideSrc",
]);

function LoopVideo({ src, alt, fill, eager, style, ...props }) {
  const ref = useRef(null);
  const [active, setActive] = useState(Boolean(eager));

  useEffect(() => {
    if (active) return undefined;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  // Browsers only autoplay muted videos; set it as a property and start playback.
  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    el.muted = true;
    const playing = el.play();
    if (playing && typeof playing.catch === "function") playing.catch(() => {});
  }, [active, src]);

  const videoProps = {};
  for (const [key, value] of Object.entries(props)) {
    if (!IMAGE_ONLY.has(key)) videoProps[key] = value;
  }
  const fillStyle = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : null;

  return (
    <video
      ref={ref}
      {...videoProps}
      src={active ? src : undefined}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      preload={active ? "auto" : "none"}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      role={alt ? "img" : undefined}
      style={fillStyle || style ? { ...fillStyle, ...style } : undefined}
    />
  );
}

/** Drop-in for next/image <Image>. */
export function MediaImage(props) {
  if (isVideo(props.src))
    return <LoopVideo {...props} eager={props.priority} />;
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} />;
}

/** Drop-in for a plain <img>. */
export function MediaImg(props) {
  if (isVideo(props.src))
    return (
      <LoopVideo
        {...props}
        eager={props.fetchPriority === "high" || props.loading === "eager"}
      />
    );
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} />;
}

/**
 * Replaces a CSS background-image animation: fills its parent (which keeps its
 * size, blur, opacity…) with the video, like background-size contain/cover.
 */
export function BackgroundMedia({ src, fit = "cover", position = "center" }) {
  const style = {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: fit,
    objectPosition: position,
  };
  if (isVideo(src))
    return (
      <LoopVideo
        src={src}
        style={style}
        poster={src.replace(/\.mp4$/i, "-poster.webp")}
        eager
      />
    );
  return (
    <div
      aria-hidden
      style={{
        width: "100%",
        height: "100%",
        backgroundImage: `url('${src}')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: position,
        backgroundSize: fit,
      }}
    />
  );
}
