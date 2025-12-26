import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { motion } from "motion/react";

const Header = ({ showMenu, setShowMenu }) => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.4 } },
  };

  const item = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <header className="fixed top-0 w-full p-5 text-(--heading) flex flex-row items-center justify-between z-30 bg-(--bg)">
      <p className="font-semibold text-2xl backdrop-blur-xl ">Habit Master</p>
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="visible"
        className="flex flex-row items-center gap-7 max-[700px]:hidden"
      >
        <motion.li
          variants={item}
          className="cursor-pointer"
          whileHover={{ y: 3 }}
          transition={{ duration: 0.1 }}
        >
          Features
        </motion.li>
        <motion.li
          variants={item}
          className="cursor-pointer"
          whileHover={{ y: 3 }}
          transition={{ duration: 0.1 }}
        >
          Roadmap
        </motion.li>
        <motion.li
          variants={item}
          className="cursor-pointer"
          whileHover={{ y: 3 }}
          transition={{ duration: 0.1 }}
        >
          Contact
        </motion.li>
      </motion.ul>
      <motion.button
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{scale: 1.10}}
        whileTap={{scale: 0.9}}
        transition={{ duration: 0.4 }}
        className="py-1.5 px-5 text-sm rounded-sm bg-(--primary) cursor-pointer max-[700px]:hidden"
      >
        Join wait list
      </motion.button>
      {showMenu ? (
        <IoClose
          onClick={() => setShowMenu(false)}
          className="min-[700px]:hidden text-2xl"
        />
      ) : (
        <HiOutlineMenuAlt3
          onClick={() => setShowMenu(true)}
          className="min-[700px]:hidden text-2xl"
        />
      )}
    </header>
  );
};

export default Header;
