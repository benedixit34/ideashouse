"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";
import IMAGETEST from "../../public/img/bg.jpg";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

gsap.registerPlugin(ScrollTrigger);

const HeroSectionTwo = () => {
  const imageRef = useRef(null);
  const [progress, setProgress] = useState();
  const [entered, setEntered] = useState();
  useEffect(() => {
    const splitTypes = document.querySelectorAll(".sec2-text");
    splitTypes.forEach((char) => {
      // Cast 'char' to 'HTMLElement'
      const charElement = char as HTMLElement;
      const text = new SplitType(charElement, { types: "words" });

      gsap.from(text.words, {
        scrollTrigger: {
          trigger: charElement,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        },
        opacity: 0.2,
        y: 5,
        stagger: 0.01,
        duration: 1,
        ease: "power2.out",
      });
    });
    const refReveal = document.querySelectorAll(".srefReveal");

    // if (imageRef.current) {
    gsap.fromTo(
      refReveal,
      {
        clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", // Start with a horizontal strip at the top
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", // Reveal the entire image
        duration: 2,
        scrollTrigger: {
          trigger: refReveal, // The image container should be the trigger
          start: "top 80%",
          end: "top 20%",
          scrub: true,
          // markers: true,
        },
        ease: "power1.inOut",
      }
    );
    // }
  }, []);

  return (
    <div className="px-[5%] w-full pb-[30dvh] flex relative">
      <div className="md:w-[70%] z-[5] w-full">
        <h1 className="md:text-[42px] text-[32px] leading-[60px] break-normal italic sec2-text">
          Welcome to Ideas House Africa, where we transcend boundaries to create
          unforgettable experiences that resonate with the heartbeat of our
          diverse continent. As an experiential agency, we don't just
          conceptualize events; we craft immersive journeys that leave a lasting
          imprint on the memories of your audience.
        </h1>
        <Link
          href=""
          className="group overflow-hidden relative transition-all ease-in-out duration-500 border-white border flex hover:flex-col gap-10 hover:gap-0 items-center justify-center w-[200px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10"
        >
          <p className="bg-transparent text-[#fff] group-hover:text-[#000] text-[12px] font-normal transition-all ease-in-out duration-500">
            Find out more
          </p>
          <ArrowRightIcon className="text-white size-4 z-50 text-[#fff] group-hover:text-[#000] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5" />

          {/* First Circle */}
          <div className="w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000"></div>

          {/* Second Circle */}
          <div className="w-[200px] h-[200px] bg-[#fff] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000"></div>
        </Link>
      </div>

      <Parallax
        translateY={[-30, 30]}
        translateX={[-30, 30]}
        easing="easeInQuad"
        // className="w-full flex items-center justify-center relative h-[15vh] "
        // ref={imageRef}
        className=" md:w-[28%] h-[70dvh] border w-full pt-30 overflow-hidden absolute right-[5%] top-29"
        // style={{
        //   // Initial clip-path hides the image, revealing only a horizontal strip
        //   clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
        // }}
      >
        {/* <div
          ref={imageRef}
          className="md:w-[28%] h-[70dvh] border w-full pt-30 overflow-hidden absolute right-[5%] top-29"
          style={{
            // Initial clip-path hides the image, revealing only a horizontal strip
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
          }}
        > */}
        <Image
          src={IMAGETEST}
          alt="bg Image"
          className="w-full h-full object-cover"
          // layout="responsive"
          // width={100}
          // height={100}
        />
        {/* </div> */}
      </Parallax>
    </div>
  );
};

export default HeroSectionTwo;
