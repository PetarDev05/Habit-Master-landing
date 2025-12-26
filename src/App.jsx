import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import Menu from "./components/Menu.jsx";
import { useState } from "react";

const App = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className="relative w-full min-h-screen bg-(--bg) overflow-hidden flex flex-col">
      <Header showMenu={showMenu} setShowMenu={setShowMenu} />
      <Menu showMenu={showMenu} />
      <Hero />
      {/* <Footer /> */}
    </div>
  );
};

export default App;
