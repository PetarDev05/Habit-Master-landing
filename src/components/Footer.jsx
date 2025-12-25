import { BsGithub } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";
import { SiSlack } from "react-icons/si";
import { BsLinkedin } from "react-icons/bs";

const Footer = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 w-full flex flex-row items-center justify-between p-5 text-(--heading)">
      <p className="text-sm">Building a better way to track habits.</p>
      <div className="flex flex-row items-center gap-5 text-sm">
        <p className="">Terms of service</p>
        <p className="">Privacy policy</p>
        <p className="">&copy; All right reserved. 2026 </p>
      </div>
      <div className="flex flex-row items-center gap-5 text-xl">
        <BsGithub className="cursor-pointer" />
        <BsInstagram className="cursor-pointer" />
        <BsTwitterX className="cursor-pointer" />
        <SiSlack className="cursor-pointer" />
        <BsLinkedin className="cursor-pointer" />
      </div>
    </div>
  );
};

export default Footer;
