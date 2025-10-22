import { useEffect, useState } from "react";
// Context
import MainContext from "./MainContext.jsx";

const ValueProvider = ({ children }) => {
  // Loading
  const [loading, setLoading] = useState(false);

  // Language
  const [language, setLanguage] = useState(
    localStorage.getItem("language") === "EN" ? "EN" : "TA"
  );

  const toggleLanguage = () => setLanguage(language === "TA" ? "EN" : "TA");

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  // Temperature
  const [temperatureUnit, setTemperatureUnit] = useState(
    localStorage.getItem("temperatureUnit") === "f" ? "f" : "c"
  );

  const toggleTemperature = () =>
    setTemperatureUnit(temperatureUnit === "c" ? "f" : "c");

  useEffect(() => {
    localStorage.setItem("temperatureUnit", temperatureUnit);
  }, [temperatureUnit]);

  // API -> https://home.openweathermap.org

  const [cityNotFound, setCityNotFound] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("");

  const search = async () => {
    if (!city.trim()) {
      setCityNotFound(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    const api = import.meta.env.VITE_API_KEY;
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}&units=${
      temperatureUnit === "c" ? "metric" : "imperial"
    }`;

    try {
      let response = await fetch(url);
      let data = await response.json();

      if (data.cod === "404") {
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      setWeatherData(data);
      setCityNotFound(false);
    } catch (error) {
      console.log("error:", error.message);
      setCityNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e) => {
    setCity(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };

  useEffect(() => {
    search();
  }, [temperatureUnit]);

  const valueContext = {
    // Loading
    loading,
    setLoading,
    // Language
    language,
    setLanguage,
    toggleLanguage,
    // Temperature
    temperatureUnit,
    setTemperatureUnit,
    toggleTemperature,
    // API
    city,
    setCity,
    search,
    handleCity,
    handleKeyDown,
    cityNotFound,
    setCityNotFound,
    weatherData,
    setWeatherData,
  };

  return (
    <MainContext.Provider value={valueContext}>{children}</MainContext.Provider>
  );
};

export default ValueProvider;
