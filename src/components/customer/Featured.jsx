import axios from "../../utils/axios";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCars } from "../../store/carSlice";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react"; 

const Featured = () => {
  const dispatch = useDispatch();
  const [errorMessage, setErrorMessage] = useState("");
  const cars = useSelector((store) => store.car.cars);

  const fetchAllCars = async () => {
    try {
      const res = await axios.get("/api/customer/get-car");
      dispatch(setCars(res.data?.car));
    } catch (error) {
      console.error("Error fetching cars:", error);
      setErrorMessage(
        error?.response?.data?.message || "Error Fetching Cars"
      );
    }
  };

  useEffect(() => {
    fetchAllCars();
  }, []);

  return (
    <div className="px-6 py-10 bg-gray-50">
      {/* Heading Subheading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Featured Cars</h2>
        <p className="text-gray-600 mt-2 text-base">
          Handpicked cars just for you – reliable, affordable, and ready to drive.
        </p>
      </div>

      {errorMessage && (
        <p className="text-red-600 font-medium text-center">{errorMessage}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars &&
          cars.slice(0, 6).map((car) => (
            <div
              key={car._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.model}
                  className="h-56 w-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {car.avaliable}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {car.maker} {car.model}
                </h3>
                <p className="text-sm text-gray-400 font-bold">{car.type}</p>
                <p className="text-sm text-gray-400 font-bold">
                  {car.yearOfPurchase} • {car.fuelType} • {car.transmission}
                </p>
                <p className="text-sm text-gray-400 font-bold">
                  {car.seats} Seats • {car.location} • Price: ₹{car.pricePerDay}/day
                </p>
                <Link
                  to={`/car/${car._id}`}
                  className="mt-3 inline-block bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
      </div>

      {/* Explore All Cars Button */}
      <div className="mt-10 flex justify-center">
        <Link
          to="/allcars"
          className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-base font-medium shadow hover:bg-black hover:text-white transition"
        >
          Explore All Cars
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default Featured;
