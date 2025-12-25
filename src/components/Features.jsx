import { FaBook } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaBottleWater } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";
import { LuDumbbell } from "react-icons/lu";
import { TbClipboardData } from "react-icons/tb";
import { LuSunMedium } from "react-icons/lu";
import { IoMoonOutline } from "react-icons/io5";

const Features = () => {
  return (
    <div className="relative flex-1">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-80 rotate-15 h-80 shadow-yellow rounded-2xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-80 rotate-30 h-80 shadow-pink rounded-2xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-80 rotate-45 h-80 shadow-blue rounded-2xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-80 rotate-60 h-80 shadow-yellow rounded-2xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-80 rotate-75 h-80 shadow-pink rounded-2xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-80 h-80 shadow-blue rounded-2xl"></div>

      <div className="w-40 h-40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 aspect-square rounded-full z-20">
        <FaBook className="text-(--heading) text-3xl absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" />
        <IoMdCheckmarkCircleOutline className="text-(--heading) text-3xl absolute top-1/8 left-1/8 -translate-x-1/2 -translate-y-1/2" />
        <LuSunMedium className="text-(--heading) text-3xl absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <IoGridOutline className="text-(--heading) text-3xl absolute top-1/8 left-7/8 -translate-x-1/2 -translate-y-1/2" />
        <LuDumbbell className="text-(--heading) text-3xl absolute top-1/2 left-full -translate-x-1/2 -translate-y-1/2" />
        <TbClipboardData className="text-(--heading) text-3xl absolute top-7/8 left-7/8 -translate-x-1/2 -translate-y-1/2" />
        <IoMoonOutline className="text-(--heading) text-3xl absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <FaBottleWater className="text-(--heading) text-3xl absolute top-7/8 left-1/8 -translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
};

export default Features;
