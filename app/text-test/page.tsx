"use client";

import { useEffect } from "react";
import GeneralLayout from "@/layouts/GeneralLayout";
import ScrollLayout from "../scrollLayout";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Image from "next/image";
import Test from "../../public/img/test.jpg";
import ShuffleText from "./heroPage";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const scrollToTop = () => {};
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Ensuring that animations happen after the component has mounted
    const splitTypes = document.querySelectorAll(".splitted-text");
    const imageClasses = document.querySelectorAll(".image-zoom");
    const sectionBs = document.querySelectorAll(".section-b");

    // GSAP animation for images with zoom effect
    imageClasses.forEach((image) => {
      gsap.fromTo(
        image,
        { scale: 0.5 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: image,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          },
          duration: 1,
          ease: "power2.out",
        }
      );
    });

    // GSAP animation for section-b reveal from top to bottom
    sectionBs.forEach((section) => {
      gsap.fromTo(
        section,
        {
          y: -800,
          //  opacity: 0
        }, // Start from above with low opacity
        {
          y: 0, // Move to the original position
          //   opacity: 1, // Gradually reveal
          scrollTrigger: {
            trigger: section,
            start: "top 20%", // Start when the top of section is near the bottom of the viewport
            end: "bottom 20%", // End when the section has mostly scrolled through
            scrub: true, // Smooth scrubbing effect
          },
          duration: 100, // Longer duration for smoother transition
          ease: "power2.out",
        }
      );
    });

    splitTypes.forEach((char) => {
      // Cast 'char' to 'HTMLElement'
      const charElement = char as HTMLElement;
      const text = new SplitType(charElement, { types: "chars" });

      gsap.from(text.chars, {
        scrollTrigger: {
          trigger: charElement, // Use the casted HTMLElement here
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
  }, []);

  return (
    <ScrollLayout>
      <GeneralLayout title="text-test">
        <section className="h-screen bg-bg-black flex items-center justify-center noisyBG">
          <h1 className="text-[#fff] text-[22px] text-center">
            <ShuffleText />
          </h1>
        </section>
        <section className="h-screen bg-bg-black flex items-center justify-center noisyBG">
          <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2 splitted-text">
            How is it that animation has its way of making people have a very
            cool feeling to the website, well I guess it's what we do
          </h1>
        </section>
        <section className="h-screen bg-bg-black flex items-center justify-center noisyBG">
          <Image
            className="image-zoom bg-gold-light w-[60%] h-1/2"
            src={Test}
            alt="Descriptive text for image"
            layout="responsive"
            width={800}
            height={600}
          />
        </section>
        <section className="h-screen flex items-center justify-center section-a bg-gold-dark z-[5] relative noisyBG">
          <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2 splitted-text">
            How is it that animation has its way of making people have a very
            cool feeling to the website, well I guess it's what we do
          </h1>
        </section>
        <section className="h-screen bg-grey-primary flex items-center justify-center section-b noisyBG">
          <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2 splitted-text">
            Section B with smooth top to bottom reveal!
          </h1>
        </section>
      </GeneralLayout>
    </ScrollLayout>
  );
}
