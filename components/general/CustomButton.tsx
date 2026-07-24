import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { CircularProgress } from "@mui/material";
import Link from "next/link";
import { ReactNode } from "react";

function CustomButton({
  onClick,
  children,
  loading,
  link,
  url,
  disabled,
}: {
  children: ReactNode;
  onClick?: (e: any) => void;
  loading?: boolean;
  link?: boolean;
  url?: string;
  disabled?: boolean;
}) {
  return link ? (
    <Link
      href={url || ""}
      className="group overflow-hidden relative transition-all ease-in-out duration-500 border-[#000] border flex hover:flex-col gap-3 hover:gap-0 items-center justify-center w-[250px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10"
    >
      <p className="bg-transparent text-[#000] group-hover:text-[#fff] text-[13px] font-bold transition-all ease-in-out duration-500">
        {loading ? (
          <CircularProgress
            size={20}
            style={{
              color: "#000",
            }}
          />
        ) : (
          children
        )}
      </p>
      <ArrowRightIcon className="text-white size-4 z-[5] text-[#000] group-hover:text-[#fff] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5" />

      <div className="w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000"></div>

      <div className="w-[200px] h-[200px] bg-[#000] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000"></div>
    </Link>
  ) : (
    <button
      disabled={disabled}
      onClick={onClick}
      className="group overflow-hidden relative transition-all ease-in-out duration-500 border-[#000] border flex hover:flex-col gap-3 hover:gap-0 items-center justify-center w-[250px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10"
    >
      <p className="bg-transparent text-[#000] group-hover:text-[#fff] text-[13px] font-bold transition-all ease-in-out duration-500">
        {loading ? (
          <CircularProgress
            size={20}
            style={{
              color: "#000",
            }}
          />
        ) : (
          children
        )}
      </p>
      <ArrowRightIcon className="text-white size-4 z-[5] text-[#000] group-hover:text-[#fff] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5" />

      <div className="w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000"></div>

      <div className="w-[200px] h-[200px] bg-[#000] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000"></div>
    </button>
  );
}
export default CustomButton;
