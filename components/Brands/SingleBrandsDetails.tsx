"use client";

import { reviews } from "@/app/lib/utils";
import { newsreader } from "@/app/ui/fonts";
import Image from 'next/image';
import PageButton from "@/components/custom/PageButton";
import { useIsMobile } from "@/components/hooks/isMobileHook";
import GeneralLayout from "@/layouts/GeneralLayout";
import Slider from "react-slick";
import Project from "../general/Project";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { Brand, ProjectPagination } from "../typings/page";
import styles from "@/layouts/layout.module.css";

export default function SingleBrandsDetails({
  brands,
  project,
}: {
  brands: Brand;
  project: ProjectPagination;
}) {
  const mobile = useIsMobile();
  const reviewSettings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    arrows: false,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    cssEase: "linear",
  };

  return (
    <GeneralLayout title="Brand Detail">
      <main>
        <header
          className="py-6 min-h-[20vh] sm:min-h-[50vh] mt-[130px]"
          style={{
            // marginTop: 130,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <div className="text-center flex flex-col items-center">
            <h1 className="text-[30px] md:text-[40px] mb-[40px] text-[#000] ">
              {brands?.name}
            </h1>
            {brands && (
              <Image
                src={brands.brand_image}
                alt={brands.name}
                width={400}
                height={200}
                className="w-[60%] sm:w-full h-auto object-contain"
              />
            )}
          </div>
        </header>
        <section
          className=" flex items-center "
          style={{
            color: "#000",
            padding: mobile ? "15px" : "0px 25vw",
            flexDirection: "column",
          }}
        >
          {brands?.description && (
            <p
              style={{
                fontSize: 20,
                fontWeight: 400,
                color: "#222",
              }}
              dangerouslySetInnerHTML={{
                __html: brands?.description,
              }}
            />
          )}
        </section>

        <section
          className="bg-[var(--bg-white)]py-14"
          style={{
            minHeight: "70vh",

            marginTop: 40,
          }}
        >
          <div
            className={
              styles.containerr +
              " " +
              "container mx-auto px-4 py-20 text-[24px] sm:text-[35px]"
            }
          >
            <h1
              style={{
                color: "#000",

                marginBottom: 20,
              }}
            >
              <span
                className={`${newsreader.className} italic font-normal text-black-primary `}
              >
                {" "}
                Related
              </span>{" "}
              Case studies & Projects
            </h1>
            {project.data?.length === 0 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <p
                  className="text-[24px] sm:text-[35px]"
                  style={{
                    color: "#000",
                    marginTop: 16,
                  }}
                >
                  No Data found.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
              {project.data!?.length > 0 &&
                project.data?.map((item: any, index) => {
                  return <Project key={index} item={item} mode="dark" />;
                })}
            </div>

            {project.data!?.length > 0 && project.data!?.length === 10 && (
              <div className="flex justify-center mt-24 mb-2 sm:mb-10">
                <PageButton text="Load more" link="/" mode="orange-gradient" />
              </div>
            )}
          </div>
        </section>

        <section className="mt-2 py-20 bg-[var(--bg-black)]">
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <div className="slider-container review_slider mt-2 sm:mt-14 md:mt-20">
              <Slider {...reviewSettings}>
                {reviews?.map((item, index) => (
                  <div key={index} className="px-4">
                    <div
                      className="grid grid-cols-1 md:grid-cols-3 gap-4"
                      style={{
                        color: "#fff",
                      }}
                    >
                      <div className="order-last md:order-first">
                        <div>
                          <h3 className="text-[#fff] text-lg font-bold mt-4 ">
                            {item.name}
                          </h3>
                          <p className="text-[#fff] w-[80%] ">
                            {item.position}
                          </p>
                        </div>
                      </div>
                      <div className="col-span-2 order-first md:order-last mb-4 md:mb-0">
                        <p
                          className={`text-[#fff] text-[18px] md:text-2xl leading-[20px] md:leading-[35px] ${newsreader.className} `}
                        >
                          "{item.para}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>{" "}
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
