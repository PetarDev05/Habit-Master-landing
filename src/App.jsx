import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <div className="relative w-full min-h-screen bg-(--bg) overflow-hidden">
      <Header />
      {/* <p className="w-fit text-8xl text-transparent bg-clip-text font-bold bg-linear-to-r from-yellow-500 via-fuchsia-500 to-blue-500">
        Master  your <br /> habits
      </p> */}
      {/* <div className="absolute top-1/2 left-1/2 -translate-1/2 w-150 aspect-square rounded-full bg-[radial-gradient(circle,var(--primary)_0%,transparent_65%)]"></div> */}
      <Footer />
    </div>
  );
};

export default App;
