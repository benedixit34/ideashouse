"use client";

import { ReactLenis, useLenis } from "lenis/react";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ScrollLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<any>(null); // Ref for Lenis component

  useEffect(() => {
    // GSAP's ticker will trigger Lenis' raf method
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000); // Call Lenis' RAF
    }

    gsap.ticker.add(update); // Add update function to GSAP ticker

    return () => {
      gsap.ticker.remove(update); // Clean up GSAP ticker on unmount
    };
  }, []);

  return (
    <ReactLenis ref={lenisRef} root autoRaf={false}>
      {children}
    </ReactLenis>
  );
}
