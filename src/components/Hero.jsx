import CTA from "./CTA.jsx";
import Announcement from "./Announcement.jsx";

const Hero = () => {
  return (
    <div className="top-18 w-full p-5 flex flex-col items-center gap-10">
      <CTA />
      <Announcement />
    </div>
  );
};

export default Hero;
