import { Link } from "react-router";
import { NAVBAR_ROUTES } from "../../constants/navbar";

const GuestSection = () => {
  return (
    <>
      <div className="relative">
        <div className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg">
          <div className="flex items-center justify-center">
            <Link
              to={NAVBAR_ROUTES.LOGIN}
              className="bg-palette-2 border-2 border-palette-2 hover:bg-transparent hover:text-palette-2 text-palette-3 py-2 px-4 rounded-full transition duration-300"
            >
              Login
            </Link>
          </div>
          <div className="flex items-center justify-center">
            <Link
              to={NAVBAR_ROUTES.REGISTER}
              className="bg-palette-2 border-2 border-palette-2 hover:bg-transparent hover:text-palette-2 text-palette-3 py-2 px-4 rounded-full transition duration-300"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default GuestSection;
