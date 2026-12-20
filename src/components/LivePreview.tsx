"use client";

import { useEffect, useRef, useState } from "react";

// the site is rendered at desktop size, then scaled down to fit the card
const WIDTH = 1440;
const HEIGHT = 900;

// A running copy of a project's site, laid over its screenshot. It is only
// loaded while the card is on screen, and never takes clicks or scrolling.
export default function LivePreview({ url, name }: { url: string; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    // small screens keep the screenshot, to save data and battery
    const wide = window.matchMedia("(min-width: 768px)");
    const resize = new ResizeObserver(() => setScale(box.clientWidth / WIDTH));
    const watch = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && wide.matches);
      if (!entry.isIntersecting) setLoaded(false);
    });
    resize.observe(box);
    watch.observe(box);
    return () => {
      resize.disconnect();
      watch.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {visible && scale > 0 && (
        <iframe
          src={url}
          title={`Live preview of ${name}`}
          tabIndex={-1}
          aria-hidden="true"
          // no popups, dialogs or navigating away from the portfolio
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          className={`origin-top-left border-0 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}
