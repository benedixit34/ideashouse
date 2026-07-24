import React from "react";
// import useIsMobile from "./hooks/UseIsMobile";
import { useIsMobile } from "./hooks/isMobileHook";

import Typography from "./custom/Typography";

export default function Footer() {
  const mobile = useIsMobile();
  return (
    <div
      style={{
        padding: mobile ? 15 : "100px 100px",
        paddingTop: mobile ? 80 : "100px",
        paddingBottom: mobile ? 50 : "100px",
      }}
      className={`min-h-40vh bg-black-900 text-white border`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div className="flex flex-col ">
          <Typography style={{ color: "#5F5F62" }} variant="h5">
            Locations
          </Typography>
          <p className="mt-5">Ideas House Marketing </p>
          <p className="mt-2">Communications Limited</p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            1 Gbindi Ninuola Street, Brooks Estate,
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            OffC.M.D Road, Magodo, Lagos
          </p>
          <a
            className="mt-5"
            style={{
              fontWeight: 200,
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Map
          </a>
        </div>
        <div className="flex flex-col ">
          <p className="mt-5">Ideas House Ghana Limited</p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            25, Abesestreet, First Step Junction, La,
          </p>

          <p style={{ fontWeight: 200 }} className="mt-2">
            OffC.M.D Road, Magodo, Lagos
          </p>
          <a
            className="mt-5"
            style={{
              fontWeight: 200,
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Map
          </a>
        </div>
        <div className="flex flex-col ">
          <Typography variant="h5" style={{ color: "#5F5F62" }}>
            Links
          </Typography>
          <p className="mt-5" style={{ fontWeight: 200 }}>
            About Us{" "}
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Services
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Work
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Thinking
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Careers
          </p>
        </div>
        <div className="flex flex-col ">
          <Typography variant="h5" style={{ color: "#5F5F62" }}>
            Connect with us
          </Typography>
          <p className="mt-5" style={{ fontWeight: 200 }}>
            LinkedIn
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Instagram
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Facebook
          </p>
          <p className="mt-2" style={{ fontWeight: 200 }}>
            Twitter
          </p>
        </div>
      </div>
      {/* <hr className="bg-white mt-10 border-t-0.5 border-gray-400 mb-6" /> */}
    </div>
  );
}
