import React from "react";

import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import { useIsMobile } from "@/components/hooks/isMobileHook";
// import { useIsMobile } from '../hooks/UseIsMobile'

const KuiSkelenton = () => {
  const mobile = useIsMobile();
  return (
    <div style={{ marginBottom: 15 }}>
      <div
        role="status"
        style={{
          flexDirection: "column",
        }}
      >
        <Skeleton
          variant="rectangular"
          width={mobile ? "100%" : "100%"}
          style={{
            backgroundColor: "#f7f7f7",
            height: 250,
            borderRadius: "5px",
          }}
        />

        <Skeleton
          style={{
            width: "100%",
            backgroundColor: "#f7f7f7",
          }}
        />
        <Skeleton
          animation="wave"
          style={{
            height: 100,
            width: "100%",
            backgroundColor: "#f7f7f7",
          }}
        />

        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default KuiSkelenton;
