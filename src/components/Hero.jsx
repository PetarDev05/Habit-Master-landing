import CTA from "./CTA.jsx";
import Announcement from "./Announcement.jsx";

const Hero = () => {
  return (
    <div className="w-full flex-1 p-10 flex flex-row items-center gap-10">
      <CTA />
      <Announcement />
    </div>
  );
};

export default Hero;
