"use client";

import { groupByDate } from "@/app/lib/utils";
import Image from 'next/image';
import Animator from "@/components/general/Animator";
import { useIsMobile } from "@/components/hooks/isMobileHook";
import GeneralLayout from "@/layouts/GeneralLayout";
import styles from "@/layouts/layout.module.css";
import { get_awards } from "@/redux/features/awards/awardSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { CircularProgress } from "@mui/material";
import { useEffect } from "react";

export default function Page() {
  const mobile = useIsMobile();
  const awardState = useAppSelector((s) => s.award);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(get_awards());
  }, []);

  return (
    <GeneralLayout title="About Us">
      <main>
        <section className="bg-[var(--bg-black)] min-h-[30vh] md:min-h-[40vh] py-6 pt-[3rem] flex items-center">
          <div
            className={styles.containerr + " " + "container mx-auto px-4 "}
            style={{
              paddingTop: 40,
            }}
          >
            {/* <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[2rem] sm:mt-[4rem] md:-mt-[1rem] lg:mt-20 xl:mt-2">
              <span
                className={`${newsreader.className} italic font-normal text-gold-primary `}
              >
                Awards
              </span>
              {"    "}& Recognition
            </h1> */}
            <Animator delay={300}>
              <h2 className="text-[70px] font-semibold  max-[642px]:text-[30px] max-[642px]:leading-normal  ">
                Awards & Recognition
              </h2>
            </Animator>
            <Animator delay={500}>
              <p className="text-[17px] md:text-[25px] ">
                We are delighted to be recognized for the great work we do in
                and out of the office brands
              </p>
            </Animator>
          </div>
        </section>

        <section
          className="bg-[#fff] text-text-black  py-10"
          // style={{
          //   padding: 20,
          // }}
        >
          <div className={styles.containerr + " " + "container mx-auto px-4 "}>
            {awardState?.is_loading ? (
              <div className="flex justify-center items-center text-center">
                <CircularProgress style={{ color: "#ffcb28" }} />
              </div>
            ) : (
              [...groupByDate(awardState?.data)]?.reverse()?.map((cur, i) => (
                <div
                  className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-12"
                  key={i}
                >
                  <div className="col-span-1">
                    <h1
                      style={{
                        color: "#000",
                        fontSize: 40,
                      }}
                    >
                      {cur[0]}
                    </h1>
                  </div>
                  <div className="col-span-3 ">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 ">
                      {cur[1]?.map((item, index) => (
                        <div className="w-full mb-4" key={index}>
                          <div
                            style={{
                              width: "100%",
                              border: "1px solid #D9D9D9",
                              borderRadius: 15,
                            }}
                          >
                            <Image
                              className="h-auto md:h-[22rem] w-full object-cover rounded-[15px] "
                              src={item?.image}
                              alt={item?.name ?? "Award image"}
                              width={800}
                              height={600}
                            />
                          </div>
                          <p className="text-[14px] md:text-base text-[#000] my-3 ">
                            {item.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
