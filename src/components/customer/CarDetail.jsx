import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSingleCar } from "../../store/carSlice";
import toast from "react-hot-toast";
import axios from "../../utils/axios";
import RentCar from "./RentCar";
import {
  Car,
  Fuel,
  Gauge,
  Users,
  MapPin,
  Calendar,
  Key,
  IndianRupee,
} from "lucide-react";

const CarDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const singleCar = useSelector((store) => store.car.singlecar);
  const [loading, setLoading] = useState(false);
  const [recommendedCars, setRecommendedCars] = useState([]);
  const [recommendationError, setRecommendationError] = useState("");
  const [recommendationLoading, setRecommendationLoading] = useState(false); // loader for recommendations

  // fetch car detail
  const handleCarDetail = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(`/api/customer/car/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const car = res.data?.car;
      if (!car) {
        toast.error("Car Not Found");
        return;
      }
      dispatch(setSingleCar(car));
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch car details"
      );
    } finally {
      setLoading(false);
    }
  };

  // recommend cars by AI
  const recommendCarByAI = async () => {
    try {
      setRecommendationError("");
      setRecommendationLoading(true); // start loading
      const token = localStorage.getItem("token");
      const res = await axios.get(`/api/customer/${id}/recommend`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const recCars = res.data?.recommendedCars || [];
      if (recCars.length === 0) {
        setRecommendationError("No recommended cars found");
      } else {
        setRecommendedCars(recCars);
      }
    } catch (error) {
      setRecommendationError(
        error.response?.data?.message || "Failed to fetch recommended cars"
      );
    } finally {
      setRecommendationLoading(false); // stop loading
    }
  };

  useEffect(() => {
    handleCarDetail();
    recommendCarByAI();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!singleCar)
    return <p className="text-center py-10">Car details not available</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Car Detail Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <img
          src={singleCar.image}
          alt={singleCar.model}
          className="mt-6 rounded-2xl shadow-lg w-full object-fit h-[400px]"
        />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">
            {singleCar.maker} {singleCar.model}
          </h1>
          <p className="text-gray-600">{singleCar.description}</p>

          {/* Car Info */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <InfoItem
              icon={<Calendar size={18} />}
              label="Year"
              value={singleCar.yearOfPurchase}
            />
            <InfoItem
              icon={<Car size={18} />}
              label="Type"
              value={singleCar.type}
            />
            <InfoItem
              icon={<Fuel size={18} />}
              label="Fuel"
              value={singleCar.fuelType}
            />
            <InfoItem
              icon={<Gauge size={18} />}
              label="Transmission"
              value={singleCar.transmission}
            />
            <InfoItem
              icon={<Users size={18} />}
              label="Seats"
              value={`${singleCar.seats} Seater`}
            />
            <InfoItem
              icon={<Key size={18} />}
              label="Reg. No"
              value={singleCar.registrationNumber}
            />
            <InfoItem
              icon={<MapPin size={18} />}
              label="Location"
              value={singleCar.location}
            />
            <InfoItem
              icon={<Car size={18} />}
              label="Status"
              value={singleCar.avaliable}
            />
          </div>

          {/* Price & Book */}
          <div className="flex items-center justify-start mt-6 gap-x-16">
            {/* Price */}
            <div className="flex items-baseline gap-1 font-bold text-gray-900">
              <IndianRupee className="w-5 h-5" />
              <span className="text-2xl">{singleCar.pricePerDay}</span>
              <span className="text-sm font-medium text-gray-600">/day</span>
            </div>

            {/* Availability & Booking */}
            {singleCar.avaliable === "Avaliable" ? (
              <RentCar
                className="gap-4"
                carId={singleCar._id}
                pricePerDay={singleCar.pricePerDay}
              />
            ) : (
              <button
                disabled
                className="bg-gray-400 text-white px-5 py-2 rounded-lg cursor-not-allowed"
              >
                Unavailable
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Recommended Cars */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Recommended Cars By AI:</h2>

        {recommendationLoading && (
          <div className="flex justify-center py-6">
            <div className="w-8 h-8 border-4 border-blue-600 border-dashed rounded-full animate-spin"></div>
          </div>
        )}

        {recommendationError && (
          <p className="text-red-500">{recommendationError}</p>
        )}

        {!recommendationLoading && recommendedCars.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedCars.map((car) => (
              <div
                key={car._id}
                className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition border"
              >
                <img
                  src={car.image}
                  alt={car.model}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">
                    {car.maker} {car.model}
                  </h3>
                  <p className="text-sm text-gray-600">{car.type}</p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" /> {car.pricePerDay}/day
                  </p>
                  <button
                    onClick={() => navigate(`/car/${car._id}`)}
                    className="w-full mt-3 bg-gray-800 hover:bg-gray-900 text-white py-2 rounded-lg"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// reusable info item
const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
    <span className="text-gray-700">{icon}</span>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  </div>
);

export default CarDetail;
