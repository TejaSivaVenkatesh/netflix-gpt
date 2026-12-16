import { LOGO_URL } from "./constants.js";
const Header = () => {
  return (
    <div className="absolute px-4 py-2 bg-linear-to-b from-black z-10">
      <img className="w-40" src={LOGO_URL} alt="logo" />
    </div>
  );
};

export default Header;
