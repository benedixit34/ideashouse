import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import SplitType from "split-type";

const ShuffleText = () => {
  const [text, setText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const placeholderRef = useRef<HTMLDivElement>(null);

  const textArray = [
    "A 360° Experiential Agency",
    "Best-in-Class marketing communication",
  ];

  // Function to wrap letters in spans for individual animation
  const wrapLetters = (text: string) => {
    if (placeholderRef.current) {
      placeholderRef.current.innerHTML = ""; // Clear previous content
      Array.from(text).forEach((letter) => {
        const span = document.createElement("span");
        span.style.filter = "blur(8px)";
        span.textContent = letter;
        placeholderRef.current!.appendChild(span);
      });
    }
  };

  // Function to shuffle and reveal letters
  const shuffleLetters = (finalText: string) => {
    wrapLetters(finalText); // Keep spaces intact

    let textArray = finalText.split(""); // Convert text to array
    let shufflingCounter = 0;
    const intervalHandles: any[] = [];

    function shuffle(index: number) {
      if (
        placeholderRef.current &&
        index < placeholderRef.current.children.length
      ) {
        if (shufflingCounter < 30) {
          textArray[index] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[
            Math.floor(Math.random() * 26)
          ];
          placeholderRef.current!.children[index].textContent =
            textArray[index];
        } else {
          placeholderRef.current!.children[index].textContent =
            finalText.charAt(index);
          clearInterval(intervalHandles[index]);
        }
      }
    }

    for (let i = 0; i < finalText.length; i++) {
      intervalHandles[i] = setInterval(() => shuffle(i), 80);
    }

    // Stop shuffling and finalize letters after a set time
    setTimeout(() => {
      shufflingCounter = 30;
      for (let i = 0; i < finalText.length; i++) {
        if (
          placeholderRef.current &&
          i < placeholderRef.current.children.length
        ) {
          placeholderRef.current!.children[i].textContent = finalText.charAt(i);
          clearInterval(intervalHandles[i]);
        }
      }
      animateBlurEffect();

      // Trigger GSAP SplitType animation after shuffling completes
      triggerGsapReveal();
    }, 1000);
  };

  // Function to clear blur effect after shuffle
  const animateBlurEffect = () => {
    if (placeholderRef.current) {
      const letters = placeholderRef.current.children;
      let index = 0;

      const clearNextLetter = () => {
        if (index < letters.length) {
          gsap.to(letters[index], { filter: "blur(0px)", duration: 0.5 });
          index++;
          if (index < letters.length) {
            setTimeout(clearNextLetter, 100);
          }
        }
      };
      setTimeout(clearNextLetter, 0);
    }
  };

  // Function to trigger GSAP and SplitType reveal animation
  const triggerGsapReveal = () => {
    const splitTypes = document.querySelectorAll(".reveal-text");

    splitTypes.forEach((char) => {
      const charElement = char as HTMLElement;
      const text = new SplitType(charElement, { types: "chars" });

      // Set initial state before animation
      gsap.set(text.chars, { opacity: 0, y: 5 });

      // Animate characters with staggered effect
      gsap.to(text.chars, {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.out",
      });
    });
  };

  // Cycle through text array with a delay
  useEffect(() => {
    const delayBeforeStart = setTimeout(() => {
      setText(textArray[currentIndex]);
    }, 2900); // 2.9-second delay before displaying the first text

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % textArray.length);
      setText(textArray[currentIndex]);
    }, 6000); // 6-second interval to change the text

    return () => {
      clearTimeout(delayBeforeStart);
      clearInterval(interval);
    };
  }, [currentIndex, textArray]);

  // Whenever the text changes, shuffle and reveal
  useEffect(() => {
    if (text) shuffleLetters(text); // Shuffle first, then reveal
  }, [text]);

  return (
    <div
      ref={placeholderRef}
      className="italic font-normal text-gold-primary text-[32px] sm:text-[40px] md:text-[56px] lg:text-[70px] leading-[60px] lg:leading-[80px] pb-0 mb-0 reveal-text"
    ></div>
  );
};

export default ShuffleText;
