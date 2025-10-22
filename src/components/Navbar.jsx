// Ui
import Language from "../ui/Language.jsx";
import Temperature from "../ui/Temperature.jsx";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center h-20 z-50">
      <p className="font-light text-xl">Vaanilai</p>
      <div className="flex items-center gap-2">
        {/* <Language /> */}
        <Temperature />
      </div>
    </div>
  );
};

export default Navbar;
