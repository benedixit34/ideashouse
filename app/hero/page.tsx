"use client";

// pages/index.tsx
import { useEffect, useRef, useState } from "react";

import { gsap, Expo } from "gsap";
import { delay } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SplitType from "split-type";
import Slider, { Settings } from "react-slick";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import Link from "next/link";
import { get_brands } from "@/redux/features/brands/brandSlices";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollLayout from "../scrollLayout";
import GeneralLayout from "@/layouts/GeneralLayout";
import ShuffleText from "../text-test/heroPage";
import HeroSectionTwo from "./HeroSectionTwo";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";
import SectionThree from "./SectionThree";
import HeroSectionOne from "./HeroSectionOne";
import HomeCaseStudy from "./HomeCaseStudy";
import HeroServices from "./HeroServices";
import HeroNewsSection from "./HeroNewsSection";
import HeroPartnersSection from "./HeroPartnersSection";
import HeroTestimonials from "./HeroTestimonials";
import HeroAwards from "./HeroAwards";
import HeroCaseStudyTwo from "./HeroCaseStudyTwo";
import HeroIntro from "./HeroIntro";
import { StarIcon } from "@/public/img/RendedIcon";

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  const [viewUpdatedCountState, setViewUpdatedCountState] = useState(0);
  const brandState = useAppSelector((s) => s.brands);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down");
  const dispatch = useAppDispatch();
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top of the page on load
  }, []);

  useEffect(() => {
    dispatch(get_brands());
  }, []);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 1000); // 1 second delay

    return () => clearTimeout(timer); // Clean up the timer on unmount
  }, []);
  const imageRef = useRef(null);
  const settings: Settings = {
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    speed: 950,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
    rtl: scrollDirection === "up", // Set RTL when scrolling up
    responsive: [
      {
        breakpoint: 1091,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 697,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handleScroll = (event: WheelEvent) => {
    if (event.deltaY < 0) {
      setScrollDirection("up");
    } else {
      setScrollDirection("down");
    }
  };

  useEffect(() => {
    window.addEventListener("wheel", handleScroll);

    return () => {
      window.removeEventListener("wheel", handleScroll);
    };
  }, []);
  useEffect(() => {
    const brandsReveal = document.querySelectorAll(".brand-cont");
    if (brandState?.data && brandState.data.length > 0) {
      // Your GSAP animations here
      gsap.fromTo(
        brandsReveal,
        {
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
          opacity: 0,
          y: 5,
          stagger: 0.01,
        },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          y: 0,
          opacity: 1,
          stagger: 1,
          duration: 0.3,
          ease: "power2.out",
          // delay: 3.6,
        }
      );
    }
  }, [brandState?.data]); // Run animation after data is fetched

  return (
    <div className="bg-bg-black">
      <ScrollLayout>
        <GeneralLayout title="text-test">
          <ParallaxProvider>
            <HeroSectionOne />
            <HeroIntro />
            <HeroCaseStudyTwo />

            <div className="text-[180px] font-normal bg-[#fff] w-full leading-[9rem]  max-[642px]:text-[80px] max-[642px]:leading-normal text-bg-black px-[5%] flex items-center gap-5 flex-wrap max-[481px]:gap-1 max-[481px]:!leading-[68px] max-[481px]:!text-[60px] pb-[10dvh]">
              <span className="overflow-hidden case-text-split ">OUR</span>
              <span
                id="custom-stroke2"
                className="hero-text-split overflow-hidden case-text-split"
              >
                SERVICES
              </span>
              <span>
                <StarIcon
                  id="star-icon"
                  className="md:w-[100px] md:h-[100px] w-[50px] h-[50px]"
                />
              </span>
            </div>
            <HeroServices
              setViewUpdatedCount={setViewUpdatedCountState}
              viewUpdatedCount={viewUpdatedCountState}
            />
            <HeroPartnersSection />
            <HeroTestimonials viewUpdatedCount={viewUpdatedCountState} />
            <HeroNewsSection />
            <HeroAwards />
          </ParallaxProvider>
        </GeneralLayout>
      </ScrollLayout>
    </div>
  );
};

export default HomePage;
