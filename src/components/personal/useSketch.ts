"use client";

import { useEffect, useState } from "react";
import { onSketch, readSketch, type Sketch } from "@/lib/sketch";

/** Skissen fra forsiden, lest etter at siden er tegnet (serveren viser alltid standardteksten). */
export function useSketch() {
  const [sketch, setSketch] = useState<Sketch | null>(null);
  useEffect(() => {
    const update = () => setSketch(readSketch());
    update();
    return onSketch(update);
  }, []);
  return sketch;
}
