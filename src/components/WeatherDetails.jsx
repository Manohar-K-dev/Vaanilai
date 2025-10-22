import { useContext } from "react";
// Context
import MainContext from "../context/MainContext";

const WeatherDetails = () => {
  const { weatherData } = useContext(MainContext);

  // If no weather data, show a message or empty state
  if (!weatherData) {
    return (
      <div className="space-y-4 bg-card/40 backdrop-blur-md rounded-2xl p-6 border border-border/30">
        <p className="text-lg font-semibold">Weather Details</p>
        <div className="space-y-3">
          <div className="flex justify-between border-b border-border/30 text-gray-300 py-2">
            <p>Cloudiness</p>
            <span className="font-semibold">--%</span>
          </div>
          <div className="flex justify-between border-b border-border/30 text-gray-300 py-2">
            <p>Humidity</p>
            <span className="font-semibold">--%</span>
          </div>
          <div className="flex justify-between border-b border-border/30 text-gray-300 py-2">
            <p>Wind</p>
            <span className="font-semibold">--km/h</span>
          </div>
          <div className="flex justify-between border-b border-border/30 text-gray-300 py-2">
            <p>Rain</p>
            <span className="font-semibold">--mm</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 bg-card/40 backdrop-blur-md rounded-2xl p-6 border border-border/30">
      <p className="text-lg font-semibold">Weather Details</p>
      <div className="space-y-3">
        <div className="flex justify-between border-b border-border/30 md:hover:border-primary/50 text-gray-300 py-2">
          <p>Cloudiness</p>
          <span className="font-semibold">{weatherData.clouds?.all}%</span>
        </div>
        <div className="flex justify-between border-b border-border/30 md:hover:border-primary/50 text-gray-300 py-2">
          <p>Humidity</p>
          <span className="font-semibold">{weatherData.main?.humidity}%</span>
        </div>
        <div className="flex justify-between border-b border-border/30 md:hover:border-primary/50 text-gray-300 py-2">
          <p>Wind</p>
          <span className="font-semibold">
            {" "}
            {weatherData.wind?.speed
              ? Math.round(weatherData.wind.speed * 3.6)
              : 0}
            km/h
          </span>
        </div>
        <div className="flex justify-between border-b border-border/30 md:hover:border-primary/50 text-gray-300 py-2">
          <p>Rain</p>
          <span className="font-semibold">
            {weatherData.rain?.["1h"] || weatherData.rain?.["3h"] || 0}mm
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;
