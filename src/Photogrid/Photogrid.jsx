import gif from "../assets/images/work.gif"
import { useLanguage } from "../context/LanguageContext";
import "./photogrid.css"



const Photogrid = () => {
  const { isMalayalam } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center w-screen h-[103vh] p-10 bg-black">
      <span className="text-4xl sm:text-6xl font-des">
        WORK IN PROGRESS!!!
        <br />
      </span>
        <span className="text-sm my-10">
        (still lol)
        </span>
      <div className="stamp-border">
      <img src={gif} alt="workingGIf"  className="stamp-border"/>
      </div>
    </div>
  );
};

export default Photogrid;
