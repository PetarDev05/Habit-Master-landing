import {
  NodeJs,
  React,
  MongoDB,
  ExpressJsLight,
  TailwindCSS,
  ViteJS,
} from "developer-icons";
import { LuSendHorizontal } from "react-icons/lu";
import { motion } from "motion/react";
import { useState } from "react";

const CTA = ({ setShowNotfication }) => {
  const [input, setInput] = useState("");
  const [disabled, setDisabled] = useState(false);

  const sendNotification = () => {
    if (!input) {
      return;
    }
    setDisabled(true);
    setShowNotfication(true);
    setTimeout(() => {
      setShowNotfication(false);
      setDisabled(false);
    }, 4000);
    setInput("");
  };

  const handleChange = (e) => {
    const { value } = e.target;
    setInput(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="flex flex-col items-start justify-between gap-5 min-[1000px]:flex-1 "
    >
      <p className=" text-5xl min-[500px]:text-6xl text-transparent bg-clip-text font-bold bg-linear-to-r from-(--yellow) via-(--pink) to-(--blue)">
        Master your habits
      </p>
      <p className="text-lg text-(--text)">
        Habit Master is a smart, easy-to-use habit tracking app that helps you
        build better routines, stay consistent, and visualize your progress, all
        in one simple platform.
      </p>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.4 }}
        className=" py-1.5 px-5 text-lg rounded-md bg-(--primary) cursor-pointer text-(--heading)"
      >
        Get early access
      </motion.button>
      <div className="flex flex-col min-[500px]:flex-row items-start min-[500px]:items-center min-[500px]:gap-5 max-[500px]:mt-5 w-fit">
        <p className="text-(--text) text-lg">Built using: </p>
        <div className="flex flex-row items-center gap-3 min-[700px]:gap-5">
          <MongoDB className="w-7" />
          <ExpressJsLight className="w-7" />
          <React className="w-7" />
          <NodeJs className="w-7" />
          <ViteJS className="w-7" />
          <TailwindCSS className="w-7" />
        </div>
      </div>
      <div className="flex flex-col items-start text-(--heading) gap-3">
        <p className="text-xl">Get notified about release!</p>
        <div className="flex flex-row items-center gap-5 h-14 p-1 bg-(--input-gray)  rounded-full">
          <input
            type="email"
            onChange={handleChange}
            value={input}
            required
            className="h-full rounded-full px-4 max-[500px]:w-40"
            placeholder="Enter your email"
          />
          <button
            onClick={sendNotification}
            disabled={disabled}
            className="h-full w-12 bg-(--primary) rounded-full flex items-center justify-center cursor-pointer"
          >
            <LuSendHorizontal className="text-2xl" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CTA;
