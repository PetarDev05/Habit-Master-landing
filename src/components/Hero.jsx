import CTA from "./CTA.jsx";
import Announcement from "./Announcement.jsx";

const Hero = ({ setShowNotfication }) => {
  return (
    <div className="top-18 w-full p-5 flex flex-col min-[1000px]:flex-row min-[1000px]:px-10 min-[1000px]:py-0 min-[1000px]:flex-1 items-center gap-10">
      <CTA setShowNotfication={setShowNotfication} />
      <Announcement />
    </div>
  );
};

export default Hero;
