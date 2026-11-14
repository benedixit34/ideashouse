import React, { useEffect, useState } from "react";
import Image from "next/image";
import Slider, { Settings } from "react-slick";
import { about_slider_images, value_options } from "../lib/utils";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutImageSlider = () => {
  const [viewportHeight, setViewportHeight] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setViewportHeight(window.innerHeight);
    }
  }, []);

  const settings: Settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 10000,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    // centerPadding: "30px",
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
  useEffect(() => {
    const imageClasses = document.getElementById("image-zoom");

    gsap.fromTo(
      imageClasses,
      { scale: 0.5 },
      {
        scale: 1,
        scrollTrigger: {
          trigger: imageClasses,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        //   markers: true, // Uncomment for debugging
        },
        duration: 1,
        ease: "power2.out",
      }
    );
  }, [viewportHeight]);

  return (
    <div className="bg-bg-black">
      <div className="">
        <div className="!z-[2]" id="image-zoom">
          <Slider {...settings} className="w-full md:h-[40dvh] md:mt-0 mt-[10dvh]">
            {about_slider_images?.map((item, index) => (
              <div key={index} className="relative px-1 h-[15rem] sm:h-[45rem]">
                <Image
                  src={item}
                  alt="about us photos"
                  fill
                  sizes="100vw"
                  className="rounded-[15px] object-cover"
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default AboutImageSlider;
