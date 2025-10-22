import { useContext } from "react";
// Icons
import { LuSearch } from "react-icons/lu";
// UI
import LiveLocation from "../ui/LiveLocation.jsx";
// Context
import MainContext from "../context/MainContext.jsx";

const SearchLocation = () => {
  const { search, handleCity, handleKeyDown, city, setCity } =
    useContext(MainContext);

  // Handle popular city click
  const handlePopularCityClick = (cityName) => {
    setCity(cityName);
  };

  return (
    <div className="space-y-4 bg-card/40 backdrop-blur-md rounded-2xl p-6 border border-border/30">
      <div className="flex justify-between gap-2">
        <LiveLocation />
        <input
          type="text"
          className="focus:border-secondary border-gray-600 border-2 bg-card font-light outline-none rounded-lg px-4 py-2 w-full"
          placeholder="Search another location"
          onChange={handleCity}
          value={city}
          onKeyDown={handleKeyDown}
        />
        <button
          title="Search Location"
          onClick={() => search()}
          className="bg-secondary text-black p-3 rounded-lg  cursor-pointer"
        >
          <LuSearch />
        </button>
      </div>
      <div className="space-y-2">
        <p
          onClick={() => handlePopularCityClick("Madurai")}
          className="md:hover:bg-card md:hover:text-white text-gray-300 px-4 py-2 rounded-lg font-light"
        >
          Madurai
        </p>
        <p
          onClick={() => handlePopularCityClick("Chennai")}
          className="md:hover:bg-card md:hover:text-white text-gray-300 px-4 py-2 rounded-lg font-light"
        >
          Chennai
        </p>
        <p
          onClick={() => handlePopularCityClick("Coimbatore")}
          className="md:hover:bg-card md:hover:text-white text-gray-300 px-4 py-2 rounded-lg font-light"
        >
          Coimbatore
        </p>
        <p
          onClick={() => handlePopularCityClick("Tirunelveli")}
          className="md:hover:bg-card md:hover:text-white text-gray-300 px-4 py-2 rounded-lg font-light"
        >
          Tirunelveli
        </p>
      </div>
    </div>
  );
};

export default SearchLocation;
