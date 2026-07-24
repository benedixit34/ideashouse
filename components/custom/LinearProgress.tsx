import React from "react";
interface LINEARPROGRESSPROPS {
  percent: string;
}
export default function LinearProgress({ percent }: LINEARPROGRESSPROPS) {
  return (
    <div className="w-full h-3 bg-#0E3465  overflow-hidden">
      <div
        className="h-6 bg-blue-500 "
        style={{ width: percent, backgroundColor: "#14B8FF" }}
      ></div>
    </div>
  );
}
