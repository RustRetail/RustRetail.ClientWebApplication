import { useState } from "react";
import { LuLogOut, LuUser } from "react-icons/lu";
import NavBarMenuItem from "./NavBarMenuItem";
import { logout, type AuthState } from "../../store/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { NAVBAR_ROUTES } from "../../constants/navbar";

const LoggedInUserSection = ({ user }: { user: AuthState["user"] }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogoutClick = () => {
    dispatch(logout());
    navigate(NAVBAR_ROUTES.LOGIN);
  };

  const handleProfileClick = () => {
    navigate(NAVBAR_ROUTES.PROFILE);
  };

  return (
    <>
      {/* User Profile Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setIsDropdownOpen(true)}
        onMouseLeave={() => setIsDropdownOpen(false)}
      >
        {/* Trigger element */}
        <div className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg">
          <div className="w-8 h-8 bg-palette-2 rounded-full flex items-center justify-center">
            <LuUser className="text-palette-3 h-5 w-5" />
          </div>

          {/* Dropdown arrow */}
          <svg
            className={`w-4 h-4 text-palette-3 transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 w-auto bg-palette-3 rounded-lg shadow-lg border border-gray-200 z-50 py-2">
            {/* User Info Header */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div>
                  <div className="text-sm font-medium text-palette-1">
                    {user?.username}
                  </div>
                  <div className="text-xs text-gray-600">{user?.email}</div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              <NavBarMenuItem
                icon={LuUser}
                label="Profile"
                onClick={handleProfileClick}
                variant="default"
              />
              <div className="border-t border-gray-200 mt-2 pt-2">
                <NavBarMenuItem
                  icon={LuLogOut}
                  label="Logout"
                  onClick={handleLogoutClick}
                  variant="danger"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default LoggedInUserSection;
