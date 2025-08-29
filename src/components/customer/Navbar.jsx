import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/customerSlice";
import { Menu, User } from "lucide-react"; 
import toast from "react-hot-toast";

const Navbar = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const customer = useSelector((store) => store.customer.customer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
    toast.success("Logout Successful");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between py-4 px-4 sm:px-8 border-b border-gray-300 bg-white relative">
      {/* Logo */}
      <h1
        onClick={() => setMenuVisible(!menuVisible)}
        className="sm:text-3xl text-2xl font-extrabold text-blue-700 cursor-pointer"
      >
        <span className="text-black">Easy</span>Drive
      </h1>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-6 font-medium text-gray-700 items-center">
        <NavLink to="/" className="hover:text-blue-600 transition">
          Home
        </NavLink>
        <NavLink to="/allcars" className="hover:text-blue-600 transition">
          All Cars
        </NavLink>
      </ul>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-6 relative">
        {/* Profile OR Login */}
        {customer ? (
          <div className="relative">
            <User
              className="w-5 md:w-6 h-6 text-black-700 cursor-pointer"
              onClick={() => setProfileDropdown(!profileDropdown)}
            />
            {profileDropdown && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-md py-2 z-50 text-sm text-gray-700">
                <div className="px-4 py-2 font-semibold">Hi, {customer.name}</div>
                <NavLink
                  to="/bookings"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setProfileDropdown(false)}
                >
                  Your Bookings
                </NavLink>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  onClick={() => {
                    setProfileDropdown(false);
                    handleLogout();
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <NavLink to="/login">
            <button className="hidden md:block px-4 py-2 bg-blue-700 text-white rounded-full text-sm font-medium hover:bg-blue-800 transition">
              Login
            </button>
          </NavLink>
        )}

        {/* Hamburger Icon */}
        <Menu
          className="w-5 h-6 text-black cursor-pointer md:hidden"
          onClick={() => setMenuVisible(!menuVisible)}
        />
      </div>

      {/* Sidebar (Mobile) */}
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          menuVisible ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ width: "75%" }}
      >
        <div className="flex flex-col gap-6 p-6">
          <button
            onClick={() => setMenuVisible(false)}
            className="self-end text-3xl font-bold text-gray-700"
          >
            &times;
          </button>

          <NavLink
            to="/"
            onClick={() => setMenuVisible(false)}
            className="text-lg font-medium text-gray-700 hover:text-blue-600"
          >
            Home
          </NavLink>
          <NavLink
            to="/allcars"
            onClick={() => setMenuVisible(false)}
            className="text-lg font-medium text-gray-700 hover:text-blue-600"
          >
            All Cars
          </NavLink>

          {!customer && (
            <NavLink
              to="/login"
              onClick={() => setMenuVisible(false)}
              className="text-lg font-medium text-gray-700 hover:text-blue-600"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
