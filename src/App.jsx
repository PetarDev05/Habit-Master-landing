import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <div className="relative w-full min-h-screen bg-(--bg) overflow-hidden flex flex-col">
      <Header />
      <Hero />
      {/* <div className="absolute top-1/2 left-1/2 -translate-1/2 w-150 aspect-square rounded-full bg-[radial-gradient(circle,var(--primary)_0%,transparent_65%)]"></div> */}
      <Footer />
    </div>
  );
};

export default App;
