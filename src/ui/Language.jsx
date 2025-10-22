import { useContext } from "react";
// Icons
import { LuGlobe } from "react-icons/lu";
// Context
import MainContext from "../context/MainContext";

const Language = () => {
  const { language, toggleLanguage } = useContext(MainContext);
  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center justify-center gap-2 text-sm font-medium bg-card/50 rounded-md h-9 px-3 md:hover:border-secondary border-border/50 text-white border-2"
    >
      <LuGlobe />
      {language === "TA" ? <span>TA</span> : <span>EN</span>}
    </button>
  );
};

export default Language;
