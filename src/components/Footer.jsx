import { BsGithub } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";
import { SiSlack } from "react-icons/si";
import { BsLinkedin } from "react-icons/bs";

const Footer = () => {
  return (
    <div className="w-full flex flex-col min-[1000px]:flex-row items-center justify-between gap-10 p-5 text-(--heading) min-[1000px]:p-8">
      <p className="text-sm">Building a better way to track habits.</p>
      <div className="flex flex-col items-center gap-5 text-sm sm:flex-row">
        <p className="cursor-pointer">Terms of service</p>
        <p className="cursor-pointer">Privacy policy</p>
        <p className="cursor-pointer">&copy; All rights reserved. 2026 </p>
      </div>
      <div className="flex flex-row items-center gap-5 text-xl">
        <a href="https://github.com/PetarDev05/" target="_blank" className="">
          <BsGithub className="cursor-pointer" />
        </a>
        <a href="#" target="_blank" className="">
          <BsInstagram className="cursor-pointer" />
        </a>
        <a href="#" target="_blank" className="">
          <BsTwitterX className="cursor-pointer" />
        </a>
        <a href="#" target="_blank" className="">
          <SiSlack className="cursor-pointer" />
        </a>
        <a href="#" target="_blank" className="">
          <BsLinkedin className="cursor-pointer" />
        </a>
      </div>
    </div>
  );
};

export default Footer;
