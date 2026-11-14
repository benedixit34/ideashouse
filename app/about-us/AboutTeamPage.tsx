import React from "react";
import Image from "next/image";
import { newsreader } from "../ui/fonts";
import styles from "@/layouts/layout.module.css";
import Slider from "react-slick";
import { about_office_images, leaders } from "../lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";

const AboutTeamPage = () => {
  const reviewSettings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    draggable: true,
    autoplay: true,
    autoplaySpeed: 6000,
    cssEase: "linear",
    fade: true,
    arrows: false,
  };

  const homeServicesCasrouselSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    autoplaySpeed: 6000,
    cssEase: "ease-out",
    swipeToSlide: true,
    touchThreshold: 10,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          autoplay: true,
          speed: 500,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
          dots: true,
          autoplay: true,
          speed: 500,
        },
      },
    ],
    className: "slides",
    nextArrow: <SampleNextArrow to="next" />,
    prevArrow: <SamplePrevArrow to="prev" />,
  };

  return (
    <div>
      {" "}
      <section className="bg-[#000] w-full !p-0">
        <div className="w-full py-4 ">
          {/* <div className='slider-container team_slider about_slider absolute right-0 left-0 -top-[15.3rem] px-3 '> */}
          <div className="slider-container team_slider about_slider relative w-full">
            <Slider {...reviewSettings}>
              {about_office_images?.map((item, index) => (
                <div key={index} className="px-1 ">
                  <Image
                    src={item}
                    alt="about us photos"
                    width={2556}
                    height={1078}
                    className="rounded-[15px] w-full h-[15rem] sm:h-auto object-cover "
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
      <section className="bg-[#000] -mt-1 pt-5">
        <div className={styles.containerr + " " + "container mx-auto"}>
          {/* <div className='pt-[10rem] sm:pt-[16rem] md:pt-[22rem] lg:pt-[24rem] xl:pt-[28rem] '> */}
          <div className=" w-full flex flex-col items-center justify-center px-[5%]">
            <h1 className="text-[#fff] text-[24px] sm:text-[32px] md:text-[38px] lg:text-[45px] leading-[36px] sm:leading-[36px] md:leading-[40px] lg:leading-[55px] pb-0 mb-0 w-full sm:w-[72%] text-center">
              With a core team of creative minds, we are{" "}
              <span
                className={`${newsreader.className} italic font-normal text-gold-primary`}
              >
                the crazy ones
              </span>{" "}
              who prides itself as the most diligent and professional BTL Agency
              of repute
            </h1>
          </div>
        </div>
      </section>
      <section className="bg-[#000] -mt-2 pt-12 sm:pt-16 md:pb-20 pb-5 ">
        <div className={styles.containerr + " " + " mx-auto px-[5%]"}>
          <h3 className="text-[24px] sm:text-[30px] md:text-[38px] lg:text-[45px] text-[#5F5F62] ">
            Leadership
          </h3>
          <div className="slider-container client_slider about_leadership_slider my-16 text-text-black">
            <Slider {...homeServicesCasrouselSettings}>
              {leaders?.map((item, index) => (
                <div key={index} className="px-4">
                  <div className="relative h-[300px] sm:h-[359px] md:h-[379px] lg:h-[399px] rounded-md overflow-hidden hover:shadow-xl hover:shadow-grey-primary delay-150 duration-150">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 992px) 50vw, 25vw"
                      className="object-cover rounded-md transition-all ease-in-out hover:scale-105 delay-150 duration-150"
                      style={{ objectPosition: '0 20%' }}
                    />
                  </div>
                  <h3 className="text-[24px] mt-2 mb-0 text-gold-primary ">
                    {item.name}
                  </h3>
                  <p className="text-[16px] text-[#fff] ">{item.position}</p>
                </div>
                // </Link>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutTeamPage;

const SamplePrevArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div onClick={onClick} className={`arrow ${className}`}>
      <ArrowLeftIcon
        className="arrows arrow_left text-grey-primary hover:text-grey-primary "
        style={{ fontSize: "8rem", width: "8rem", height: "8rem" }}
      />
    </div>
  );
};

function SampleNextArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div onClick={onClick} className={`arrow ${className}`}>
      <ArrowRightIcon
        className="arrows arrow_right text-[#fff] hover:text-grey-primary "
        style={{ fontSize: "8rem", width: "8rem", height: "8rem" }}
      />
    </div>
  );
}
