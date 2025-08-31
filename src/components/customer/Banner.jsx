import banner_car from "../../assets/banner_car.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "../../utils/axios";
import { setCars } from "../../store/carSlice";
import toast from "react-hot-toast";

const Banner = () => {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSearch = async () => {
    if (!location.trim()) return toast.error("Location is required");
    try {
      const res = await axios.get(`/api/customer/search?q=${location}&type=${type}`);
      // dispatch the array from backend
      const carsArray = Array.isArray(res.data.car) ? res.data.car : [];
      dispatch(setCars(carsArray));
      navigate("/browse");
    } catch (err) {
      console.error("Error fetching cars:", err.message);
    }
  };

  return (
    <div className="relative w-full min-h-[85vh] flex items-center justify-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 lg:px-20">
      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl">

        {/* Left Content */}
        <div className="text-center lg:text-left max-w-xl space-y-6">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
            Find the Perfect Ride for Your Journey
          </h1>
          <p className="text-lg text-gray-100 font-light drop-shadow-md">
            Premium cars, affordable prices, and easy booking – all in one place.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-2xl mt-8 flex flex-col lg:flex-row items-center gap-4 p-4">
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
            <input
              type="text"
              placeholder="Car Type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
            <button
              onClick={handleSearch}
              className="bg-indigo-600 hover:bg-indigo-700 transition-all text-white font-semibold px-8 py-3 rounded-lg shadow-lg w-full lg:w-auto cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-12 lg:mt-0 lg:ml-12 flex justify-center">
          <img
            src={banner_car}
            alt="Car Banner"
            className="w-[90%] lg:w-[600px] drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
