"use client";

import Image from 'next/image';
import Animator from "@/components/general/Animator";
import GeneralLayout from "@/layouts/GeneralLayout";
import styles from "@/layouts/layout.module.css";
import { get_services } from "@/redux/features/services/servicesSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import Link from "next/link";
import { useEffect } from "react";

export default function Home() {
  const dispatch = useAppDispatch();
  const { data } = useAppSelector((s) => s.services);
  useEffect(() => {
    dispatch(get_services());
  }, []);

  return (
    <GeneralLayout title="About Us">
      <main className="bg-[var(--bg-black)]">
        <section>
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            <div className="min-h-[60vh] md:min-h-[80vh] py-10 pt-20 flex flex-col justify-center font-normal ">
              {/* <h1 className="text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2">
                <span
                  className={`${newsreader.className} italic font-normal text-gold-primary `}
                >
                  Real solutions{" "}
                </span>
                to our clients’ marketing needs and challenges.
              </h1> */}
              <Animator delay={300}>
                <h2 className="text-[70px] font-semibold  max-[642px]:text-[30px] max-[642px]:leading-normal">
                  {" "}
                  Real solutions to our clients’ marketing needs and challenges.
                </h2>
              </Animator>

              <Animator delay={500}>
                <p className="text-[18px] lg:text-[24px] mt-5 w-[100%] lg:w-[60%] leading-[34px]] mb-4 ">
                  We ask questions about our client’s brands, their consumers
                  and route to market understanding in order to uncover relevant
                  insights. We then use our creative talents to unlock ideas
                  that resonate with the target market, thereby differentiating
                  our brands from competition.
                </p>
              </Animator>
            </div>
          </div>
        </section>

        <section>
          <div
            className={
              styles.containerr + " " + "container mx-auto p-6 pb-[9rem]"
            }
          >
            {/* Responsive grid layout */}
            {data?.map((item, index) => (
              <Link
                href={{
                  pathname: "/services/view",
                  query: {
                    id: item?.slug,
                  },
                }}
              >
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-8 items-center mb-6 serv_div 
                  transition-all delay-150 duration-150 ease-in-out "
                  key={index}
                >
                  {/* Image Section */}
                  <div
                    className={` ${
                      index % 2 !== 0 ? "md:order-first  " : "md:order-last "
                    } mb-0 serv_div1 relative h-[12rem] md:h-[30rem] overflow-hidden rounded-t-[15px] rounded-b-none md:rounded-[15px]`}
                  >
                    <Image
                      src={item.image}
                      alt="Service Image"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="rounded-t-[15px] rounded-b-none md:rounded-[15px] shadow-lg object-cover transition-all delay-150 duration-150 ease-in-out "
                    />
                  </div>

                  {/* Text Section */}
                  <div
                    className={` ${
                      index % 2 !== 0 ? "md:order-last " : "md:order-first "
                    } serv_div2 p-6 md:p-14 bg-[#161616] h-full w-full flex justify-center flex-col text-left rounded-t-none rounded-b-[15px] md:rounded-[15px] transition-all delay-150 duration-150 ease-in-out`}
                  >
                    <Image
                      src={item.icon}
                      width={80}
                      height={80}
                      className="h-20 w-20 object-contain mb-7 transition-all delay-150 duration-150 ease-in-out"
                      alt="Service Icon"
                    />
                    <h1 className="text-3xl  mb-4">{item.name}</h1>
                    <p className="text-[18px] text-[#D9D9D9] ">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
