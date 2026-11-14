"use client";
import { reviews } from "@/app/lib/utils";
import { newsreader } from "@/app/ui/fonts";
import Image from 'next/image';
import CaseStudy from "@/components/general/CaseStudy";
import { useIsMobile } from "@/components/hooks/isMobileHook";
import GeneralLayout from "@/layouts/GeneralLayout";
import Slider from "react-slick";
import { CaseStudyData, SingleCaseStudyData } from "../typings/page";
import { useAppSelector } from "@/redux/hooks";
import CaseStudyVideoPlayer from "./CaseStudyVideoPlayer";
import { useState } from "react";
import styles from "@/layouts/layout.module.css";

export default function CaseStudyInfo({
  caseStudy: {
    page_bg,
    name,
    about,
    challenge,
    brief,
    approach,
    outcome,
    video_url,
    brand,
  },
  images,
}: SingleCaseStudyData) {
  const [open, setOpen] = useState<boolean>(false);
  const caseStudyState = useAppSelector((e) => e.casestudy);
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
  return (
    <GeneralLayout title="Case Study Details">
      <main>
        <header
          className="relative bg-cover bg-center min-h-[60vh] md:min-h-[80vh] flex items-center p-6 md:p-24"
          style={{
            backgroundImage: `url(${page_bg})`,
          }}
        >
          <div
            style={{
              // opacity:10000,
              background: "#000",
              height: "100%",
            }}
            className="absolute inset-0 bg-black opacity-70"
          ></div>

          <div className="relative z-10 w-full">
            <p
              style={{
                fontSize: 25,
              }}
            >
              {brand?.name}
            </p>
            <h1
              style={{
                marginTop: 15,
                width: mobile ? "100%" : "60%",
              }}
              className="text-white text-[32px] sm:text-[48px] md:text-7xl font-bold"
            >
              {name}
            </h1>
          </div>
        </header>

        <section
          className="mt-[5%] min-h-[30vh] flex items-center "
          style={{
            color: "#000",
            padding: mobile ? "15px" : "0px 25vw",
            flexDirection: "column",
          }}
        >
          {about && (
            <p
              className="text-base sm:text-[20px] "
              style={{
                fontWeight: 400,
                color: "#222",
              }}
              dangerouslySetInnerHTML={{
                __html: about,
              }}
            />
          )}
        </section>

        {video_url && (
          <CaseStudyVideoPlayer
            open={open}
            videoLink={video_url}
            onClose={() => {
              setOpen(false);
            }}
          />
        )}

        <div className="px-6 sm:px-16 md:px-24">
          <section
            style={{
              // backgroundImage: `url("/Case Study/case.png")`,
              position: "relative",
              backgroundImage: `url(${page_bg})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "50vh",
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                // opacity:10000,
                borderRadius: 15,
                background: "#000",
                height: "100%",
              }}
              className="absolute inset-0 bg-black opacity-80"
            ></div>
            <button
              onClick={() => {
                setOpen(true);
              }}
              style={{
                background: "linear-gradient(to right,#FECB4E,#FFCB29,#DE5B41)",
                height: 45,
                width: 200,
                position: "relative",
                borderRadius: 20,
                fontWeight: "bold",
              }}
            >
              Play Reel
            </button>
          </section>
        </div>

        <section className=" py-14">
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-14">
              <div
                style={{
                  border: "1px solid #FFCB28",
                  padding: 45,
                  borderRadius: 20,
                  color: "#000",
                  background:
                    " linear-gradient(#fff,rgba(255, 220, 111, 0.4),rgb(255, 255, 255))",
                }}
              >
                <h1 className="text-lg sm:text-[24px] text-[30px] ">
                  Challenges
                </h1>
                {challenge && (
                  <p
                    className="mt-5 text-base sm:text-[18px] md:text-[20px]"
                    dangerouslySetInnerHTML={{
                      __html: challenge,
                    }}
                  />
                )}
              </div>
              <div
                style={{
                  border: "1px solid #FFCB28",
                  padding: 45,
                  borderRadius: 20,
                  color: "#000",
                  background:
                    " linear-gradient(#fff,rgba(255, 220, 111, 0.4),rgb(255, 255, 255))",
                }}
              >
                <h1 className="text-lg sm:text-[24px] text-[30px] ">
                  The Brief
                </h1>
                {brief && (
                  <p
                    className="mt-5 text-base sm:text-[18px] md:text-[20px]"
                    dangerouslySetInnerHTML={{
                      __html: brief,
                    }}
                  />
                )}
              </div>

              <div
                style={{
                  border: "1px solid #FFCB28",
                  padding: 45,
                  borderRadius: 20,
                  color: "#000",
                  background:
                    " linear-gradient(#fff,rgba(255, 220, 111, 0.4),rgb(255, 255, 255))",
                }}
              >
                <h1 className="text-lg sm:text-[24px] text-[30px] ">
                  The Approach
                </h1>
                {brief && (
                  <p
                    className="mt-5 text-base sm:text-[18px] md:text-[20px]"
                    dangerouslySetInnerHTML={{
                      __html: approach,
                    }}
                  />
                )}
              </div>

              <div
                style={{
                  border: "1px solid #FFCB28",
                  padding: 45,
                  borderRadius: 20,
                  color: "#000",
                  background:
                    " linear-gradient(#fff,rgba(255, 220, 111, 0.4),rgb(255, 255, 255))",
                }}
              >
                <h1 className="text-lg sm:text-[24px] text-[30px] ">
                  The Outcome
                </h1>
                {brief && (
                  <p
                    className="mt-5 text-base sm:text-[18px] md:text-[20px]"
                    dangerouslySetInnerHTML={{
                      __html: outcome,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-2 sm:py-14">
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-14">
              {images?.map((cur, i) => (
                <Image
                  key={i}
                  style={{
                    // marginBottom: 20,
                    borderRadius: 20,
                  }}
                  src={cur.image}
                  alt="Service Image"
                  width={800}
                  height={600}
                  className="w-full h-[12rem] md:h-[450px] rounded-t-[15px] rounded-b-none md:rounded-[15px] shadow-lg object-cover "
                />
              ))}
            </div>
          </div>
        </section>

        <div className="mt-2 sm:mt-14 md:mt-20 pb-4">
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <Slider {...reviewSettings}>
              {reviews?.map((item, index) => (
                <div key={index} className="px-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="order-last md:order-first  ">
                      <div>
                        {/* <img
												src={item.image}
												alt={item.name}
												// className='w-[55px] h-[71px] '
												className='w-[71px] h-auto object-contain'
											/> */}

                        <h3 className="text-[#000] text-lg font-bold mt-4 ">
                          {item.name}
                        </h3>
                        <p className="text-[#000] w-[80%] ">{item.position}</p>
                      </div>
                    </div>
                    <div className="col-span-2 order-first md:order-last mb-4 md:mb-0">
                      <p
                        className={`text-[#000] text-[18px] md:text-2xl leading-[20px] md:leading-[35px] ${newsreader.className} `}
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

        <section className="bg-[var(--bg-black)] py-14">
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <h1
              style={{
                fontSize: 35,
                marginBottom: 20,
              }}
            >
              <span
                className={`${newsreader.className} italic font-normal text-gold-primary `}
              >
                Related{" "}
              </span>
              Case studies
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
              {caseStudyState?.data?.data?.map(
                (item: CaseStudyData, index: number) => {
                  return (
                    index <= 2 && (
                      <CaseStudy key={index} item={item} mode="light" />
                    )
                  );
                }
              )}
            </div>
          </div>
        </section>
        {/* <section className="bg-[var(--bg-black)] py-14">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
              {caseStudies?.map((item, index) => {
                return (
                  index <= 2 && (
                    <CaseStudy key={index} item={item} mode="light" />
                  )
                );
              })}
            </div>
          </div>
        </section> */}
      </main>
    </GeneralLayout>
  );
}
