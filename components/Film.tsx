"use client";

import { useEffect, useRef } from "react";

type FilmProps = {
  file: string;
  mode: "hero" | "preview" | "viewer";
  paused?: boolean;
  description?: string;
};

export default function Film({
  file,
  mode,
  paused = false,
  description,
}: FilmProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const path = "/media/" + file;

  useEffect(() => {
    const video = ref.current!;
    if (paused) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const canPlay = () => visible && !motion.matches && !document.hidden;
    const cover = () => video.classList.remove("playing");
    function stop() {
      video.autoplay = false;
      video.pause();
      cover();
    }
    function sync() {
      if (!canPlay()) return stop();
      video.muted = true;
      video.autoplay = true;
      if (!video.hasAttribute("src")) video.src = path + ".mp4";
      video.play().catch(() => {
        if (video.paused) cover();
      });
    }
    function playing() {
      if (canPlay()) video.classList.add("playing");
      else stop();
    }

    // Exclude the space behind the sticky header when deciding what is visible.
    const header = document.querySelector("header");
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      const offset = mode === "viewer" ? 0 : (header?.offsetHeight ?? 0);
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting && entry.intersectionRatio > 0;
          sync();
        },
        { rootMargin: "-" + offset + "px 0px 0px", threshold: [0, 0.001] },
      );
      observer.observe(video);
    }
    const resize = new ResizeObserver(observe);
    if (header && mode !== "viewer") resize.observe(header);
    observe();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    video.addEventListener("playing", playing);
    video.addEventListener("pause", cover);
    video.addEventListener("error", cover);
    return () => {
      visible = false;
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
      video.removeEventListener("playing", playing);
      video.removeEventListener("pause", cover);
      video.removeEventListener("error", cover);
      stop();
    };
  }, [mode, path, paused]);

  return (
    <span
      className={"film " + mode + "-film"}
      style={{ backgroundImage: 'url("' + path + '.jpg")' }}
    >
      <video
        ref={ref}
        id={mode === "hero" ? "reel" : mode === "viewer" ? "player" : undefined}
        poster={path + ".jpg"}
        preload="none"
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden={!description}
        aria-label={description}
      />
    </span>
  );
}
