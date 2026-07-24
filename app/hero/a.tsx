import React, { useEffect, useState } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";

const texts = [
  "A 360° Experiential Agency",
  "Best-in-Class Marketing Communication",
];

const HeroIntro = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [textToDisplay, setTextToDisplay] = useState(texts[0]);

  useEffect(() => {
    const textElement = document.querySelector(".heroHeadingSplits") as HTMLElement;

    if (textElement) {
      // Initialize SplitType
      const splitText = new SplitType(textElement, { types: "words" });
      
      // Animate out
      gsap.to(splitText.words, {
        opacity: 0,
        scale: 0.5,
        stagger: 0.05,
        duration: 0.5,
        onComplete: () => {
          // Update text after the animation completes
          setTextToDisplay(texts[currentTextIndex]);

          // Animate in
          gsap.from(splitText.words, {
            opacity: 0,
            scale: 0.5,
            stagger: 0.05,
            duration: 0.5,
          });
        }
      });

      // Cleanup SplitType instance
      return () => {
        splitText.revert();
      };
    }
  }, [textToDisplay]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 4000); // Change text every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-[5%] flex items-center justify-center flex-col bg-[#fff] py-[30dvh]">
      <h1 className="text-[80px] font-bold bg-transparent w-full leading-[9rem] text-gold-primary max-[642px]:text-[60px] max-[642px]:leading-normal text-center heroHeadingSplits">
        {textToDisplay}
      </h1>
      <p className="md:text-[30px] text-[18px] font-normal md:leading-[40px] break-normal italic switch-word-case text-bg-black text-center">
        Welcome to Ideas House Africa, where we transcend boundaries to create
        unforgettable experiences that resonate with the heartbeat of our
        diverse continent. As an experiential agency, we don't just
        conceptualize events; we craft immersive journeys that leave a lasting
        imprint on the memories of your audience.
      </p>
    </div>
  );
};

export default HeroIntro;
