import axios from "../../utils/axios";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCars } from "../../store/carSlice";
import { Link } from "react-router-dom";

const AllCars = () => {
  const dispatch = useDispatch();
  const [errorMessage, setErrorMessage] = useState("");
  const cars = useSelector((store) => store.car.cars);

  // fetch all cars
  const fetchAllCars = async () => {
    try {
      const res = await axios.get("/api/customer/get-car");
      dispatch(setCars(res.data.car));
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message || "Unable to fetch Cars at the moment"
      );
    }
  };

  useEffect(() => {
    fetchAllCars();
  }, []);

  return (
    <div className="text-center my-14 px-4">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
        Choose Your Ride
      </h2>
      <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
        Explore our wide range of cars—from budget-friendly options to premium
        models.
      </p>

      {errorMessage && (
        <p className="text-red-600 font-medium text-center mt-4">{errorMessage}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {cars &&
          cars.map((car) => (
            <div
              key={car._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition duration-300"
            >
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.model}
                  className="h-56 w-full object-cover"
                />
                <span
                  className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full shadow-md ${
                    car.avaliable === "Available"
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                  }`}
                >
                  {car.avaliable}
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-lg font-bold text-gray-800">
                  {car.maker} {car.model}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{car.type}</p>
                <p className="text-sm text-gray-500">
                  {car.yearOfPurchase} • {car.fuelType} • {car.transmission}
                </p>
                <p className="text-sm text-gray-500">
                  {car.seats} Seats • {car.location}
                </p>
                <p className="mt-2 text-base font-semibold text-blue-600">
                  ₹{car.pricePerDay}/day
                </p>
                <Link
                  to={`/car/${car._id}`}
                  className="mt-4 inline-block w-full text-center bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AllCars;
