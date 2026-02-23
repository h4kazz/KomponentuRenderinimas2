import About from "./About.jsx";
import About2 from "./About2.jsx";

const Main = () => {
  return (
    <>
      <div className="pl-30 pr-30 pt-4 flex-col gap-10 h-screen">
        <About2 />
        <About />
      </div>
    </>
  );
};

export default Main;
