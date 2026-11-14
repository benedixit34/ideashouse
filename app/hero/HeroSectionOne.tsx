import React, { useEffect, useRef, useState } from "react";
import SplitType from "split-type";
import { gsap, Expo } from "gsap";
import { StarIcon } from "@/public/img/RendedIcon";

const HeroSectionOne = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  // The poster renders immediately, then the loop is fetched once the browser
  // is idle so it never competes with the first paint.
  useEffect(() => {
    const src = window.matchMedia("(max-width: 640px)").matches
      ? "/vid/hero-loop-360.mp4"
      : "/vid/hero-loop-720.mp4";

    const start = () => setVideoSrc(src);

    if ("requestIdleCallback" in window) {
      const idleId = (window as any).requestIdleCallback(start, {
        timeout: 2000,
      });
      return () => (window as any).cancelIdleCallback(idleId);
    }

    const timeout = setTimeout(start, 800);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const splitTypes = document.querySelectorAll(".hero-text-split");
    splitTypes.forEach((char) => {
      // Cast 'char' to 'HTMLElement'
      const charElement = char as HTMLElement;
      const text = new SplitType(charElement, { types: "chars" });

      gsap.fromTo(
        text.chars,
        {
          opacity: 0,
          y: "125px",
          stagger: 0.1,
          duration: 0.5,
          delay: 0.2,
          ease: "power2.out",
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          delay: 0.2,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    });

    const starIcon = document.getElementById("star-icon");
    gsap.to(starIcon, {
      rotation: 360,
      duration: 2,
      ease: "linear",
      repeat: -1, // infinite loop
    });
    gsap.fromTo(
      videoRef.current,
      {
        clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", // Start fully hidden (left side, very small width)
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", // Reveal the full video (left to right)
        duration: 2,
        ease: "power1.inOut",
      }
    );

    gsap.to(videoRef.current, {
      width: "100%", // Full width
      height: "100vh", // Full viewport height
      left: 0, // Align left
      right: 0, // Align right
      bottom: 0, // Align bottom
      duration: 1, // Duration of size and position animation
      ease: "power2.inOut", // Easing function
      delay: 2.2,
    });
  }, []);

  return (
    <div className="h-[100dvh] w-full flex items-center justify-center relative overflow-x-hidden">
      <div className="w-full h-full z-[5] flex items-end justify-center mix-blend-difference">
        <div className="mix-blend-difference text-[180px] font-normal bg-transparent w-full leading-[9rem] pb-[10dvh] max-[642px]:text-[80px] max-[642px]:leading-normal">
          <span className="w-full flex justify-end px-[5%] border-b hero-text-spli hero-text-split overflow-hidden">
            IDEAS
          </span>
          <div className="flex justify-center items-center gap-5">
            <span
              id="custom-stroke"
              className="mix-blend-normal hero-text-split overflow-hidden"
            >
              HOUSE
            </span>
            <StarIcon id="star-icon" className="md:w-[100px] md:h-[100px]" />
          </div>
          <span className="w-full flex justify-end px-[5%] border-y hero-text-split overflow-hidden">
            AFRICA
          </span>
        </div>
      </div>

      <video
        ref={videoRef}
        src={videoSrc ?? undefined}
        poster="/vid/hero-poster.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        onCanPlay={(event) => {
          // Some browsers ignore autoplay when src is attached after mount.
          event.currentTarget.play().catch(() => {});
        }}
        className="absolute bottom-[10%] right-[10%] w-[60%] h-[40dvh] object-cover "
        style={{
          clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", // Initial clip-path hides the video
        }}
      />
    </div>
  );
};

export default HeroSectionOne;
