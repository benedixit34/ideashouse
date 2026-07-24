import React, { useState, useEffect } from "react";
import { Parallax } from "react-scroll-parallax";
import Slider, { Settings } from "react-slick";
import { gsap, Expo } from "gsap";
import SplitType from "split-type";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useIsMobile } from "@/components/hooks/isMobileHook";

const HeroAboutPage = () => {
  const [currentCount, setCurrentCount] = useState(132);
  const isMobile = useIsMobile();
  let intervalId: NodeJS.Timeout;
  const settings: Settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 5000,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    arrows: false,
    // rtl: scrollDirection === "up", // Set RTL when scrolling up
    responsive: [
      {
        breakpoint: 1091,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 697,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const settings2: Settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 5000,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    arrows: false,
    rtl: true,
    responsive: [
      {
        breakpoint: 1091,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 697,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  useEffect(() => {
    const splitTypes = document.querySelectorAll(".hero-text-split");
    const widthDivider = document.getElementById("widthDivider");
    const leftElement = document.getElementById("heroAboutLeftElement");
    const rightElement = document.getElementById("heroAboutRightElement");
    const fadeInHeroText = document.getElementById("fade-in-about-hero-text");

    splitTypes.forEach((char) => {
      // Cast 'char' to 'HTMLElement'
      const charElement = char as HTMLElement;
      const text = new SplitType(charElement, { types: "words" });

      gsap.fromTo(
        text.words,
        {
          opacity: 0,
          scale: 0.5,
          stagger: 0.1,
          duration: 0.5,
        },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.5,
        }
      );
    });
    gsap.fromTo(
      fadeInHeroText,
      {
        opacity: 0,
        scale: 0.5,
        stagger: 0.1,
        duration: 0.5,
      },
      {
        opacity: 1,
        scale: 1,
        stagger: 0.1,
        duration: 0.5,
      }
    );

    const splitPTexts = document.querySelectorAll(".hero-text-split-ps");

    splitPTexts.forEach((char) => {
      // Cast 'char' to 'HTMLElement'
      const charElement = char as HTMLElement;
      const text = new SplitType(charElement, { types: "words" });

      gsap.fromTo(
        text.words,
        {
          opacity: 0.5,
          // scale: 0.5,
          stagger: 0.1,
          duration: 0.5,
          delay: 1,
        },
        {
          opacity: 1,
          // scale: 1,
          stagger: 0.1,
          duration: 0.5,
          delay: 1,
        }
      );
    });

    gsap.fromTo(
      widthDivider,
      {
        width: "0%",
        duration: 1.5,
        delay: 0.5,
      },
      {
        width: "20%",
        duration: 1.5,
        delay: 0.5,
      }
    );
    gsap.fromTo(
      leftElement,
      {
        scale: 0.2,
        left: "-120%",
        duration: 1,
        delay: 1,
      },
      {
        // scale: 1,
        left: "10%",
        duration: 1,
        delay: 1,
      }
    );

    gsap.fromTo(
      leftElement,
      {
        scale: 0.2,
        duration: 1.5,
        delay: 2,
      },
      {
        scale: 1,
        duration: 1.5,
        delay: 2,
      }
    );
    gsap.fromTo(
      rightElement,
      {
        scale: 0.2,
        right: "-120%",
        duration: 1,
        delay: 1.2,
      },
      {
        // scale: 1,
        right: "10%",
        duration: 1,
        delay: 1.2,
      }
    );

    gsap.fromTo(
      rightElement,
      {
        scale: 0.2,
        duration: 1.5,
        delay: 2.2,
      },
      {
        scale: 1,
        duration: 1.5,
        delay: 2.2,
      }
    );
  }, []);
  // max-[642px]:text-[80px]
  // text-[50px]
  // md:text-[180px]
  return (
    <div className="md:h-[100dvh] md:py-0 md:pt-0 pt-[15dvh] w-full flex flex-col items-center justify-center relative overflow-x-hidden">
      <p className="mb-2 text-[#6c6c6c] font-bold">ABOUT US</p>
      <h1
        className={`mix-blend-difference text-[13.5vw] md:text-[9.375dvw] font-bold bg-transparent w-full md:leading-[9rem] pb-[5dvh] text-gold-primary  max-[642px]:leading-[50px] text-center ${
          isMobile ? "fade-in-about-hero-text" : "hero-text-split"
        }  px-[2%]`}
      >
        An award-winning marketing and sales solutions provider.
      </h1>
      <div className=" h-[1px] bg-[#525252] mb-5" id="widthDivider"></div>
      <div className="w-full flex flex-col items-end md:px-[5%] gap-10 px-[5%]">
        <p className="md:text-[16px] text-[15px] font-normal md:leading-[20px] text-[#cfcfcf] break-normal italic switch-word-case w-full text-center hero-text-split-ps">
          We are supremely passionate about marketing promotions, ideas,
          experiential activations and revenue growth. Ideas House has been
          doing one thing: Creating unexpected moments in both expected and
          unexpected channels!
        </p>
        <p className="md:text-[16px] text-[15px] font-normal md:leading-[20px] text-[#cfcfcf] break-normal italic switch-word-case w-full text-center hero-text-split-ps">
          We pride ourselves on having our boots on the ground and fingers on
          the pulse of everything that promotes the winning mentality. We
          connect brands with consumers to create memorable moments in today’s
          increasingly forgettable media landscape.
        </p>
      </div>
      {/* <Parallax
        translateY={[-20, -30]}
        translateX={[40, -80]}
        className="h-[34dvh] w-[400px] absolute bottom-[3%] left-[10%] "
        id="heroAboutLeftElement"
      >
        <div className="rotate-[-15deg] h-full w-full overflow-hidden border-[#363636] border  rounded-lg ">
          <div
            className="w-full h-full rotate-[0deg] bg-[#27272734] backdrop-filter p-6 justify-between flex flex-col"
            onMouseEnter={() => {
              //   intervalId = setInterval(() => {
              //     setCurrentCount(currentCount + 1);
              //   }, 100); // increment every 100ms
            }}
            onMouseLeave={() => {
              clearInterval(intervalId);
            }}
          >
            <video
              // ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-[80%] object-cover overflow-hidden rounded-lg"
            >
              <source
                src="/vid/anii.mp4"
                type="video/mp4"
                className="w-full h-full"
              />
            </video>
            <div className="flex items-center justify-start gap-2 h-[20%] overflow-hidden ">
              <img src="/img/award.svg" alt="award" className="w-[50px]" />
              <h1 className="font-bold text-[30px] text-[#fff]">
                {currentCount}
              </h1>
            </div>
          </div>
        </div>
      </Parallax> */}

      {/* <Parallax
        translateY={[-20, -80]}
        translateX={[-180, 80]}
        className="h-[30dvh] w-[400px] absolute top[0%] right-[10%] "
        id="heroAboutRightElement"
      >
        <div className="rotate-[-15deg] h-full w-full border-[#363636] border  rounded-lg ">
          <div className="w-full h-full flex flex-col overflow-hidden items-center gap-5 justify-center rotate-[0deg] bg-[#27272734] backdrop-filter py-5">
            <Slider {...settings} className="w-full  h-fit ">
              <NameTitle name="ABOUT US" />
              <NameTitle name="ABOUT US" />
              <NameTitle name="ABOUT US" />
            </Slider>
            <Slider {...settings2} className="w-full  h-fit ">
              <NameTitle name="ABOUT US" />
              <NameTitle name="ABOUT US" />
              <NameTitle name="ABOUT US" />
            </Slider>
            <Slider {...settings} className="w-full  h-fit ">
              <NameTitle name="ABOUT US" />
              <NameTitle name="ABOUT US" />
              <NameTitle name="ABOUT US" />
            </Slider>
          </div>
        </div>
      </Parallax> */}
    </div>
  );
};

export default HeroAboutPage;

const NameTitle = ({ name }: { name: string }) => {
  return (
    <h1 className="text-[70px] italic font-[800] leading-[50px] max-[642px]:text-[30px] max-[642px]:leading-normal text-center text-[#ffffff58] ease duration-500 pb-4 ">
      {name}
    </h1>
  );
};
