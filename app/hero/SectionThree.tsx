import React from "react";
import { Parallax } from "react-scroll-parallax";

const SectionThree = () => {
  return (
    <div>
      <h1 className="md:text-[42px] text-[32px] leading-[60px] break-normal italic px-[5%] bordder">
        <Parallax
          translateY={[-30, 30]}
          translateX={[-300, 0]}
          easing="easeInQuad"
        >
          <span className="sec2-text text-[#fff] border">CASE</span>
        </Parallax>
        STUDY
      </h1>
    </div>
  );
};

export default SectionThree;
