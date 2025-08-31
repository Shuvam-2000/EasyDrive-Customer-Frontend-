import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Browse = () => {
  const navigate = useNavigate()
  let cars = useSelector((state) => state.car.cars);
  if (!Array.isArray(cars)) cars = []; 

  return (
    <section className="px-6 py-12 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold mb-10 text-center text-gray-800">
        Available Cars
      </h2>

      {cars.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-6">
          No cars found. Try searching with different filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car._id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-4 flex flex-col"
            >
              <div className="relative w-full h-48 mb-4">
                <img
                  src={car.image}
                  alt={`${car.maker} ${car.model}`}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800">
                {car.maker} {car.model}
              </h3>
              <p className="text-gray-600 mt-1">{car.type}</p>
              <p className="text-indigo-600 font-bold text-lg mt-2">
                ₹{car.pricePerDay}/day
              </p>
              <button onClick={() => navigate(`/car/${car._id}`)} className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2 transition">
                Check Details
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Browse;
