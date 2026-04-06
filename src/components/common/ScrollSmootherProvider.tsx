"use client";

import { ScrollSmoother } from "@/lib/gsap";
import React, { useEffect } from "react";

export default function ScrollSmootherProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    ScrollSmoother.create({
      smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
      effects: true, // looks for data-speed and data-lag attributes on elements
      smoothTouch: 0.1, // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
    });
  }, []);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
