import { CaseStudyData } from "@/components/typings/page";
import { StarIcon } from "@/public/img/RendedIcon";
import { get_casestudy } from "@/redux/features/casestudy/caseStudySlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useEffect } from "react";

const HeroCaseStudyTwo = () => {
  const caseStudyState = useAppSelector((s) => s.casestudy);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(get_casestudy({}));
  }, [dispatch]);

  return (
    <div className="md:py-[20dvh] py-[10dvh] bg-[#fff]">
      <div className="text-[180px] font-normal bg-transparent w-full leading-[9rem]  max-[642px]:text-[80px] max-[406px]:text-[52px] max-[642px]:leading-normal mb-[10dvh] text-bg-black px-[5%] flex items-center gap-5 flex-wrap max-[481px]:gap-1 max-[481px]:!leading-[68px] ">
        <span className="overflow-hidden case-text-split ">CASE</span>
        <span
          id="custom-stroke2"
          className="hero-text-split overflow-hidden case-text-split"
        >
          STUDY
        </span>
        <span className="md:block hidden">
          <StarIcon
            id="star-icon"
            className="md:w-[100px] md:h-[100px] w-[50px] h-[50px]"
          />
        </span>
      </div>
      {caseStudyState?.data?.data &&
        [...caseStudyState.data.data]?.map((item: CaseStudyData, index) => {
          if (index > 2 || !item.video_url) return null; // Check for video_url

          const videoUrl = item.video_url.split("?")[0];
          const videoId = videoUrl.split("/").pop(); // Get video ID

          return (
            <Link
              href={{
                pathname: "/case-studies/view",
                query: {
                  id: item?.slug,
                },
              }}
              className="relative px-[5%] flex items-start justify-end group ease duration-500 cursor-pointer "
              key={index}
            >
              <iframe
                width="400"
                height="200"
                src={`${videoUrl}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg  opacity-0 group-hover:opacity-100 ease duration-500 md:block hidden z-[2]"
              ></iframe>
              <div className="md:border-b-2 border-b md:py-8 py-4 flex md:flex-row flex-col items-center justify-between md:w-[70%] w-full group-hover:opacity-40 ease duration-500 border-bg-black">
                <h1 className="font-bold md:text-[40px] text-[25px] text-bg-black md:w-fit w-full uppercase md:leading-auto leading-[30px]">
                  {item.name}
                </h1>
                <div className="md:!w-fit w-full flex justify-between md:mt-0 mt-4  ">
                  <p className="font-normal italic w-fit text-[12px] text-bg-black  ">
                    {item.brand?.name}{" "}
                    {/* Use optional chaining here as well */}
                  </p>
                  <ArrowRightIcon className="text-white size-4 md:hidden block w-fit" />
                </div>
              </div>
            </Link>
          );
        })}
      <div className="w-full px-[5%] flex items-center justify-center mt-10 md:mt-[20dvh]">
        <Link
          href="/case-studies"
          className="group overflow-hidden relative transition-all ease-in-out duration-500 border-[#000] border flex hover:flex-col gap-10 hover:gap-0 items-center justify-center w-[250px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10"
        >
          <p className="bg-transparent text-[#000] group-hover:text-[#000] text-[13px] font-bold transition-all ease-in-out duration-500">
            View All Case Studies
          </p>
          <ArrowRightIcon className="text-white size-4 z-[5] text-[#000] group-hover:text-[#fff] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5" />

          {/* First Circle */}
          <div className="w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000"></div>

          {/* Second Circle */}
          <div className="w-[200px] h-[200px] bg-[#000] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000"></div>
        </Link>
      </div>
    </div>
  );
};

export default HeroCaseStudyTwo;
