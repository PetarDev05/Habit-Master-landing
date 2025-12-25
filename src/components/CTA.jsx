import {
  NodeJs,
  React,
  MongoDB,
  ExpressJsLight,
  TailwindCSS,
  ViteJS,
} from "developer-icons";

const CTA = () => {
  return (
    <div className="flex-1 flex flex-col items-start justify-between gap-5 ">
      <p className="w-fit text-7xl text-transparent bg-clip-text font-bold bg-linear-to-r from-yellow-500 via-fuchsia-500 to-blue-500">
        Master your habits
      </p>
      <p className="text-xl text-(--text)">
        Habit Master is a smart, easy-to-use habit tracking app that helps you
        build better routines, stay consistent, and visualize your progress, all
        in one simple platform.
      </p>
      <button className=" py-1.5 px-5 text-lg rounded-md bg-(--primary) cursor-pointer text-(--heading)">
        Get early access
      </button>
      <div className="w-full flex flex-row items-center gap-5">
        <p className="text-(--text) text-lg">Built using: </p>
        <div className="flex flex-row items-center gap-5">
          <MongoDB className="w-7" />
          <ExpressJsLight className="w-7" />
          <React className="w-7" />
          <NodeJs className="w-7" />
          <ViteJS className="w-7" />
          <TailwindCSS className="w-7" />
        </div>
      </div>
    </div>
  );
};

export default CTA;
