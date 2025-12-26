import { FaBook } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { LuDumbbell } from "react-icons/lu";
import { TbClipboardData } from "react-icons/tb";
import { LuSunMedium } from "react-icons/lu";
import { IoMoonOutline } from "react-icons/io5";
import { motion } from "motion/react";

const Announcement = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="relative h-100 min-[500px]:h-130 min-[1000px]:flex-1"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-50 min-[500px]:w-70 min-[500px]:h-70 rotate-15 h-50 shadow-yellow rounded-2xl"
      ></motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-50 min-[500px]:w-70 min-[500px]:h-70 rotate-30 h-50 shadow-pink rounded-2xl"
      ></motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-50 min-[500px]:w-70 min-[500px]:h-70 rotate-45 h-50 shadow-blue rounded-2xl"
      ></motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-50 min-[500px]:w-70 min-[500px]:h-70 rotate-60 h-50 shadow-yellow rounded-2xl"
      ></motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-50 min-[500px]:w-70 min-[500px]:h-70 rotate-75 h-50 shadow-pink rounded-2xl"
      ></motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-50 min-[500px]:w-70 min-[500px]:h-70 h-50 shadow-blue rounded-2xl"
      ></motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeInOut", delay: 0.8 }}
        className="w-25 h-25 min-[500px]:w-40 min-[500px]:h-40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-2 aspect-square rounded-full z-20"
      >
        <IoMdCheckmarkCircleOutline className="text-(--heading) text-xl min-[500px]:text-3xl absolute top-1/8 left-1/8 -translate-x-1/2 -translate-y-1/2" />
        <LuSunMedium className="text-(--heading) text-xl min-[500px]:text-3xl absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <FaBook className="text-(--heading) text-xl min-[500px]:text-3xl absolute top-1/8 left-7/8 -translate-x-1/2 -translate-y-1/2" />
        <TbClipboardData className="text-(--heading) text-xl min-[500px]:text-3xl absolute top-7/8 left-7/8 -translate-x-1/2 -translate-y-1/2" />
        <IoMoonOutline className="text-(--heading) text-xl min-[500px]:text-3xl absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <LuDumbbell className="text-(--heading) text-xl min-[500px]:text-3xl absolute top-7/8 left-1/8 -translate-x-1/2 -translate-y-1/2" />
        <p className="text-(--heading) text-sm min-[500px]:text-xl text-center">
          Comming soon
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Announcement;
