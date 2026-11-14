//

"use client";

import Image from 'next/image';
import GeneralLayout from "@/layouts/GeneralLayout";
import styles from "@/layouts/layout.module.css";
import { get_brands } from "@/redux/features/brands/brandSlices";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { CircularProgress } from "@mui/material";
import Link from "next/link";
import { useEffect } from "react";

export default function Page() {
  const brandState = useAppSelector((s) => s.brands);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(get_brands());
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
            {/* <h1 className='text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[2rem] sm:mt-[4rem] md:-mt-[1rem] lg:mt-20 xl:mt-2'>
							<span
								className={`${newsreader.className} italic font-normal text-gold-primary `}
							>
								Our
							</span>
							{'    '} Clients
						</h1> */}
            <h2 className="text-[70px] font-semibold  max-[642px]:text-[30px] max-[642px]:leading-normal  ">
              Our Clients
            </h2>

            <p className="text-[17px] md:text-[25px] ">
              We’ve built long lasting partnership with the most progressive
              brands
            </p>
          </div>
        </section>

        <section className="py-16 mb-20">
          <div className={styles.containerr + " " + "container mx-auto px-4"}>
            {/* <div className='grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-0'>
							{brandState?.is_loading ? (
								<div className='flex justify-center text-center'>
									<CircularProgress
										style={{ color: '#ffcb28' }}
									/>
								</div>
							) : (
								brandState?.data?.map((item, index) => (
									<div
										key={index}
										className={`${
											String(index * 3).includes('9')
												? 'col-span-1 sm:col-span-3 row-span-1 sm:row-span-2'
												: 'col-span-1 row-span-1'
										}`}
									>
										<Link
											href={{
												pathname:
													'/portfolio/clients/info',
												query: {
													id: item?.slug,
												},
											}}
										>
											<div
												className={`${
													String(index * 3).includes(
														'9'
													)
														? 'h-[10rem] sm:h-[20rem]'
														: 'h-[10rem]'
												} border-[.5px] border-[#D9D9D9] flex justify-center items-center `}
											>
												<img
													src={item?.brand_image}
													className='grayscale hover:grayscale-0 w-[80px] sm:w-[100px] h-[40px] sm:h-[50px] object-contain '
												/>
												{String(index * 3).includes(
													'9'
												) ? (
													<p className='text-text-black w-[60%] pl-8 hidden sm:inline '>
														{item?.description}
													</p>
												) : null}
											</div>
										</Link>
									</div>
								))
							)}
						</div> */}

            {brandState?.is_loading ? (
              <div className="flex justify-center text-center">
                <CircularProgress style={{ color: "#ffcb28" }} />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-0">
                {brandState?.data?.map((item, index) => (
                  <div
                    key={index}
                    className={`${
                      String(index * 3).includes("9")
                        ? "col-span-1 sm:col-span-3 row-span-1 sm:row-span-2"
                        : "col-span-1 row-span-1"
                    }`}
                  >
                    <Link
                      href={{
                        pathname: "/portfolio/clients/info",
                        query: {
                          id: item?.slug,
                        },
                      }}
                    >
                      <div
                        className={`${
                          String(index * 3).includes("9")
                            ? "h-[10rem] sm:h-[20rem]"
                            : "h-[10rem]"
                        } border-[.5px] border-[#D9D9D9] flex justify-center items-center `}
                      >
                        <Image
                          src={item?.brand_image}
                          alt={item?.name ?? "Brand logo"}
                          width={100}
                          height={50}
                          className="grayscale hover:grayscale-0 w-[80px] sm:w-[100px] h-[40px] sm:h-[50px] object-contain "
                        />
                        {String(index * 3).includes("9") ? (
                          <p className="text-text-black w-[60%] pl-8 hidden sm:inline ">
                            {item?.description}
                          </p>
                        ) : null}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </GeneralLayout>
  );
}
