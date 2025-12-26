import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import Menu from "./components/Menu.jsx";
import Notification from "./components/Notification.jsx";
import { useState } from "react";

const App = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showNotification, setShowNotfication] = useState(false);
  return (
    <div className=" w-full min-h-screen bg-(--bg) overflow-hidden flex flex-col">
      <Header showMenu={showMenu} setShowMenu={setShowMenu} />
      <Notification
        showNotification={showNotification}
      />
      <Menu showMenu={showMenu} />
      <Hero setShowNotfication={setShowNotfication} />
      <Footer />
    </div>
  );
};

export default App;
