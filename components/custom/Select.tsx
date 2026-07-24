import { ChevronDownIcon } from "@heroicons/react/24/solid";
import React, { useState, useRef, useEffect } from "react";

// Define the props interface
interface DropdownSelectProps {
  options: any[] | any;
  defaultOption: string;
  mode?: "light" | "dark";
  width?: "normal" | "lg";
  onSelect?: (selected: string) => void;
}

const DropdownSelect: React.FC<DropdownSelectProps> = ({
  options,
  defaultOption,
  onSelect,
  mode = "dark",
  width = "normal",
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
    if (onSelect) {
      onSelect(option);
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        style={{
          background: mode === "dark" ? "#282828" : "#F5F5F5",
          minWidth: "160px",
          height: 50,
        }}
        className={`${
          mode === "dark" ? "text-gray-700" : "text-text-black"
        }  px-4 py-2  shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="flex items-center justify-between ">
          {selectedOption === ""
            ? defaultOption
            : options
                ?.find(
                  (item: { value: string; name: string }) =>
                    item?.value === selectedOption
                )
                ?.name?.slice(0, 18)}
          <span
            className="float-right"
            style={{
              color: "#D9D9D9",
            }}
          >
            <ChevronDownIcon
              color={`${mode === "dark" ? "text-gray-700" : "#000"}`}
              style={{
                width: "1rem",
                height: "1rem",
              }}
            />
          </span>
        </span>
      </button>
      {isOpen && (
        <div style={{ position: "absolute", zIndex: 10,width:"100%" }}>
          <ul
            style={{
              background: "#fff",
              color: "#000",
              height: 250,
              overflow: "scroll",
              border: "none",
            }}
            className="w-full bg-white border border-gray-300 rounded-md shadow-lg mt-2"
          >
            <li
              className={`px-4 py-2 hover:bg-gray-200 cursor-pointer ${
                defaultOption === selectedOption ? "bg-gray-200" : ""
              }`}
              onClick={() => handleOptionSelect("")}
            >
              {defaultOption}
            </li>
            {options?.map(
              (
                option: {
                  name: string;
                  value: string;
                },
                index: number
              ) => (
                <li
                  key={index}
                  className={`px-4 py-2 hover:bg-gray-200 cursor-pointer ${
                    option?.value === selectedOption ? "bg-gray-200" : ""
                  }`}
                  onClick={() => handleOptionSelect(option?.value)}
                >
                  {option?.name}
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropdownSelect;
