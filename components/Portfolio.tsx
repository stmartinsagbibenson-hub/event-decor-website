"use client";

import { useEffect, useRef, useState } from "react";
import { site, type GalleryItem } from "@/site-config";
import { BookLink, Icon } from "./Brand";
import Film from "./Film";

const categories = ["All", ...new Set(site.gallery.map((item) => item.type))];

export default function Portfolio() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const visible = site.gallery.filter(
    (item) => category === "All" || item.type === category,
  );
  const viewing = selected !== null;

  return (
    <>
      <section className="hero" aria-labelledby="headline">
        <Film mode="hero" file={site.hero} paused={viewing} />
        <div className="hero-copy">
          <p className="kicker">Event design &amp; decoration</p>
          <h1 id="headline">
            Your event,
            <br />
            <i>beautifully styled.</i>
          </h1>
          <BookLink />
        </div>
      </section>
      <section className="wrap" id="work">
        <p className="kicker">The portfolio</p>
        <div className="work-head">
          <h2>
            Our <i>work</i>
          </h2>
          <div id="filters" role="group" aria-label="Filter work by category">
            {categories.map((type) => (
              <button
                key={type}
                aria-pressed={category === type}
                onClick={() => setCategory(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div id="gallery" aria-live="polite">
          {visible.map((item, index) => (
            <button
              key={item.file}
              aria-label={"View " + item.title + ". " + item.alt}
              onClick={() => setSelected(index)}
            >
              <Film mode="preview" file={item.file} paused={viewing} />
              <strong>{item.title}</strong>
              <small>{item.type}</small>
            </button>
          ))}
        </div>
        {selected !== null && (
          <Viewer
            items={visible}
            start={selected}
            onDismiss={() => setSelected(null)}
          />
        )}
      </section>
    </>
  );
}

function Viewer({
  items,
  start,
  onDismiss,
}: {
  items: GalleryItem[];
  start: number;
  onDismiss: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(start);
  const item = items[index];
  const step = (offset: number) =>
    setIndex((current) => (current + offset + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="caption"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      onTouchStart={(event) => {
        const point = event.touches[0];
        touch.current =
          event.touches.length === 1
            ? { x: point.clientX, y: point.clientY }
            : null;
      }}
      onTouchEnd={(event) => {
        if (!touch.current) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current.x;
        const dy = point.clientY - touch.current.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy))
          step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <button
        className="circle"
        id="close"
        aria-label="Close viewer"
        onClick={onDismiss}
      >
        <Icon id="cross" />
      </button>
      <Film
        key={item.file}
        file={item.file}
        mode="viewer"
        description={item.alt}
      />
      <p id="caption" aria-live="polite">
        {item.title} · {index + 1} / {items.length}
      </p>
    </dialog>
  );
}
