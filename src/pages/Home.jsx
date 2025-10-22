// Components
import Navbar from "../components/Navbar.jsx";
import SearchLocation from "../components/SearchLocation.jsx";
import Weather from "../components/Weather.jsx";
import WeatherDetails from "../components/WeatherDetails.jsx";
import Footer from "../components/Footer.jsx";
// Images
import clear from "../assets/Clear.jpg";
import cloud from "../assets/Cloud.jpg";
import cloudy from "../assets/Cloudy.jpg";
import evCloudy from "../assets/EV-Cloudy.jpg";
import fog from "../assets/Fog.jpg";
import lightning from "../assets/Lightning.jpg";
import havyRain from "../assets/Rain-Havy.jpg";
import miniRain from "../assets/Rain-mini.jpg";
import snow from "../assets/Snow.jpg";
import { useContext } from "react";
import MainContext from "../context/MainContext.jsx";
import Loading from "../ui/Loading.jsx";

const Home = () => {
  const { loading } = useContext(MainContext);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="bg-three text-white p-6 min-h-screen overflow-hidden">
          <Navbar />
          <div className="h-full grid md:grid-cols-[1.1fr_0.7fr]">
            <Weather />
            <div className="space-y-4">
              <SearchLocation />
              <WeatherDetails />
            </div>
          </div>
          <Footer />
        </div>
      )}
    </>
  );
};

export default Home;
