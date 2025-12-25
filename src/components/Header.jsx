

const Header = () => {
  return (
    <header className="w-full p-5 text-(--heading) flex flex-row items-center justify-between">
      <p className="font-semibold text-2xl backdrop-blur-xl ">Habit Master</p>
      <ul className="flex flex-row items-center gap-10">
        <li className="cursor-pointer">Features</li>
        <li className="cursor-pointer">Roadmap</li>
        <li className="cursor-pointer">Contact</li>
      </ul>
      <div className="flex flex-row items-center gap-5">
        <button className="py-1.5 px-5 text-sm rounded-sm bg-(--primary) cursor-pointer">
          Join wait list
        </button>
        
      </div>
    </header>
  );
};

export default Header;
