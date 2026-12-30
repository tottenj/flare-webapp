'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

type ScaledFrameProps = {
  /** Width in pixels to lay the content out at. */
  width: number;
  children: ReactNode;
};

/** Lays its content out at a fixed width, then shrinks it to fit the space there is. */
export default function ScaledFrame({ width, children }: ScaledFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [height, setHeight] = useState<number>();

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!frame || !content) return;

    const fit = () => {
      // Hidden on small screens, where there is nothing to measure.
      if (frame.clientWidth === 0) return;
      const nextScale = Math.min(1, frame.clientWidth / width);
      setScale(nextScale);
      // Shrinking doesn't change the space the content takes up, so set that here.
      setHeight(content.offsetHeight * nextScale);
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    observer.observe(content);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={frameRef} className="overflow-hidden" style={{ height }}>
      <div
        ref={contentRef}
        className={scale === null ? 'invisible' : 'origin-top-left'}
        style={{ width, transform: scale === null ? undefined : `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
