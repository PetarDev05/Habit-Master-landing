import CTA from "./CTA.jsx";
import Features from "./Features.jsx";

const Hero = () => {
  return (
    <div className="w-full flex-1 p-10 flex flex-row items-center gap-10">
      <CTA />
      <Features />
    </div>
  );
};

export default Hero;
