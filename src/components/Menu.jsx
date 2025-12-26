const Menu = ({ showMenu }) => {
  return (
    <div
      className={`fixed  w-full flex flex-col items-center justify-center text-(--heading) gap-3 z-25 bg-(--bg) transition-all duration-300 min-[700px]:hidden ${
        showMenu ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <ul className="flex flex-col items-center w-full">
        <li className="cursor-pointer py-2">Features</li>
        <li className="cursor-pointer py-2">Roadmap</li>
        <li className="cursor-pointer py-2">Contact</li>
      </ul>
      <button className="py-1.5 px-5 text-sm rounded-sm bg-(--primary) cursor-pointer">
        Join wait list
      </button>
      <div className="w-full h-5 bg-linear-to-b from-(--bg) to-(--yellow)"></div>
    </div>
  );
};

export default Menu;
