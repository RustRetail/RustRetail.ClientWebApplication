import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import GuestSection from "./GuestSection";
import Logo from "./Logo";
import LoggedInUserSection from "./LoggedInUserSection";

const NavBar = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <>
      {/* Main container */}
      <nav className="bg-palette-1 shadow-sm border-b border-gray-200">
        {/* Max-width container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Flex container */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo />
            {/* Navigation links */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <LoggedInUserSection user={user} />
              ) : (
                <GuestSection />
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
