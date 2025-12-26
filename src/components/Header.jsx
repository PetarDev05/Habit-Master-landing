import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Header = ({ showMenu, setShowMenu }) => {
  return (
    <header className="fixed top-0 w-full p-5 text-(--heading) flex flex-row items-center justify-between z-30 bg-(--bg)">
      <p className="font-semibold text-2xl backdrop-blur-xl ">Habit Master</p>
      <ul className="flex flex-row items-center gap-7 max-[700px]:hidden">
        <li className="cursor-pointer">Features</li>
        <li className="cursor-pointer">Roadmap</li>
        <li className="cursor-pointer">Contact</li>
      </ul>
      <button className="py-1.5 px-5 text-sm rounded-sm bg-(--primary) cursor-pointer max-[700px]:hidden">
        Join wait list
      </button>
      {showMenu ? (
        <IoClose onClick={() => setShowMenu(false)} className="min-[700px]:hidden text-2xl" />
      ) : (
        <HiOutlineMenuAlt3 onClick={() => setShowMenu(true)} className="min-[700px]:hidden text-2xl" />
      )}
    </header>
  );
};

export default Header;
