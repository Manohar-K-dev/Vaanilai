// Icons
import { useContext } from "react";
import {
  LuCloud,
  LuCloudLightning,
  LuCloudRain,
  LuMapPin,
  LuMoon,
  LuSun,
} from "react-icons/lu";
// Context
import MainContext from "../context/MainContext.jsx";

const Weather = () => {
  const { cityNotFound, weatherData } = useContext(MainContext);

  // Format current date
  const getCurrentDate = () => {
    const date = new Date();
    const options = {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    return date.toLocaleDateString("en-US", options);
  };

  // Get weather icon based on condition
  const getWeatherIcon = () => {
    if (!weatherData || !weatherData.weather || !weatherData.weather[0]) {
      return <LuSun className="text-8xl text-secondary" />;
    }

    const weatherMain = weatherData.weather[0].main.toLowerCase();
    // const isNight = new Date().getHours() >= 18 || new Date().getHours() <= 6;

    switch (weatherMain) {
      case "clear":
        return <LuSun className="text-8xl text-secondary" />;
      // isNight ? (
      // <LuMoon className="text-8xl text-secondary" />
      // ) : (
      // <LuSun className="text-8xl text-secondary" />;
      // );
      case "thunderstorm":
        return <LuCloudLightning className="text-8xl text-secondary" />;
      case "drizzle":
      case "rain":
        return <LuCloudRain className="text-8xl text-primary" />;
      case "snow":
      case "atmosphere":
        return <LuCloud className="text-8xl" />;
      case "clouds":
        return <LuCloud className="text-8xl" />;
      default:
        return <LuSun className="text-8xl text-secondary" />;
    }
  };

  // Get weather description
  const getWeatherDescription = () => {
    if (!weatherData || !weatherData.weather || !weatherData.weather[0]) {
      return "";
    }
    return weatherData.weather[0].description;
  };

  // Show welcome message when no weather data is available
  if (!weatherData && !cityNotFound) {
    return (
      <div className="space-y-8 py-10 md:py-36">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="bg-card/40 backdrop-blur-md rounded-2xl p-8 border border-border/30 max-w-md">
            <LuMapPin className="text-6xl text-secondary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Welcome to Vaanilai</h2>
            <p className="text-lg text-gray-300">
              Enter your preferred location in the search bar to get current
              weather information
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {cityNotFound ? (
        <div className="flex items-center justify-center space-y-8 py-10 md:py-36">
          <p className="text-4xl font-bold">City not found</p>
        </div>
      ) : (
        <div className="space-y-8 py-10 md:py-36">
          <div className="flex items-end">
            <p className="text-6xl md:text-9xl font-bold">
              {weatherData?.main?.temp
                ? Math.round(weatherData.main.temp)
                : "--"}
              °
            </p>
            <p className="text-xl md:text-5xl font-thin">{weatherData?.name}</p>
          </div>
          <div>
            <p className="text-xl">{getCurrentDate()}</p>
            <p className="text-2xl font-medium">{getWeatherDescription()}</p>
          </div>
          <span>
            {getWeatherIcon()}
            {/* <LuSun className="text-8xl text-secondary" /> */}
            {/* <LuCloudLightning className="text-8xl text-secondary" /> */}
            {/* <LuCloudRain className="text-8xl text-primary" /> */}
            {/* <LuCloud className="text-8xl" /> */}
          </span>
        </div>
      )}
    </>
  );
};

export default Weather;

// <LuCloud />
// <LuCloudRain />
// <LuCloudLightning />
// <LuSun />
// <LuMoon />
