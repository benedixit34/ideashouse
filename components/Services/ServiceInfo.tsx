"use client";
import { reviews } from "@/app/lib/utils";
import { newsreader } from "@/app/ui/fonts";
import PageButton from "@/components/custom/PageButton";
import { useIsMobile } from "@/components/hooks/isMobileHook";
import GeneralLayout from "@/layouts/GeneralLayout";
import Slider from "react-slick";
import Project from "../general/Project";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { Service } from "../typings/page";
import client from "@/api/client";
import { useEffect, useState } from "react";
import styles from "@/layouts/layout.module.css";

export default function ServiceInfo({
  services,
  params,
}: {
  services: Service;
  params: any;
}) {
  const [project, setProject] = useState<any>([]);
  const mobile = useIsMobile();
  const reviewSettings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    cssEase: "linear",
  };
  const loadProjects = async () => {
    try {
      const res = (await client.get(`/projects?service=${params}`)).data;
      setProject(res.data?.projects);
    } catch (err: any) {}
  };
  useEffect(() => {
    loadProjects();
  }, [params]);
  return (
    <GeneralLayout title="About Us">
      <main className="bg-[var(--bg-black)]">
        <section>
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <div className="pt-[10rem] pb-[4rem] flex flex-col justify-center font-normal ">
              <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6">
                {services?.name}
              </h1>

              {services?.description && (
                <p
                  className="text-[18px] lg:text-[24px] mt-5 w-[100%] lg:w-[60%] leading-[34px]] mb-4"
                  dangerouslySetInnerHTML={{
                    __html: services?.description,
                  }}
                />
              )}
            </div>

            <header
              className="relative bg-cover bg-center min-h-[60vh] flex items-center p-6 md:p-24 rounded-lg"
              style={{
                backgroundImage: `url(${services?.image})`,
              }}
            >
              <div
                style={{
                  // opacity:10000,
                  background: "#000",
                  height: "100%",
                }}
                className="absolute inset-0 bg-black opacity-30"
              ></div>
            </header>

            <div className=" py-14">
              <h1 className="text-[#fff] text-[26px] sm:text-[28px] md:text-[30px] lg:text-[35px]">
                <span
                  className={`${newsreader.className} italic font-normal text-gold-primary `}
                >
                  Related{" "}
                </span>
                Projects & Case Study
              </h1>
              {project!?.data?.length === 0 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <p
                    style={{
                      color: "#fff",
                      marginTop: 30,
                      fontSize: 16,
                    }}
                  >
                    No Data found
                  </p>
                </div>
              )}

              <div className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
                  {project!?.data!?.length > 0 &&
                    project!?.data?.map((item: any, index: number) => {
                      return <Project key={index} item={item} mode="light" />;
                    })}
                </div>

                {project!.data!?.length > 0 &&
                  project!.data!?.length === 10 && (
                    <div className="flex justify-center mt-24 mb-2 sm:mb-10">
                      <PageButton
                        text="Load more"
                        link="/"
                        mode="orange-gradient"
                      />
                    </div>
                  )}
              </div>
            </div>

            <section className="pb-12 bg-[var(--bg-black)]">
              <div
                className={styles.containerr + " " + "container mx-auto px-4"}
              >
                <div className="slider-container review_slider mt-20">
                  <Slider {...reviewSettings}>
                    {reviews?.map((item, index) => (
                      <div key={index} className="px-4">
                        <div
                          className="grid grid-cols-3 gap-4"
                          style={{
                            color: "#fff",
                          }}
                        >
                          <div>
                            <div>
                              <h3 className="text-[#fff] text-lg font-bold mt-4 ">
                                {item.name}
                              </h3>
                              <p className="text-[#fff] w-[80%] ">
                                {item.position}
                              </p>
                            </div>
                          </div>
                          <div className="col-span-2">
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
                </div>
              </div>
            </section>
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
