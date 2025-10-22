// Icons
import { useContext } from "react";
// Icons
import { LuThermometer } from "react-icons/lu";
// Context
import MainContext from "../context/MainContext.jsx";

const Temperature = () => {
  const { temperatureUnit, toggleTemperature } = useContext(MainContext);
  return (
    <div
      title="Temperature Unit"
      onClick={toggleTemperature}
      // className="flex items-center gap-4 bg-primary rounded-lg p-2 md:hover:border-secondary border-primary border-2"
      className="inline-flex items-center justify-center gap-2 text-sm font-medium bg-card/50 rounded-md h-9 px-3 md:hover:border-secondary border-border/50 text-white border-2"
    >
      <LuThermometer className="text-lg" />
      {temperatureUnit === "c" ? <span>°C</span> : <span>°F</span>}
    </div>
  );
};

export default Temperature;
