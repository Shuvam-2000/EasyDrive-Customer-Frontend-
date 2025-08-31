import bottom_manner from "../../assets/bottom_manner.png";

const BottomBanner = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-pink-500 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6">
        
        {/* Left - Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={bottom_manner}
            alt="Drive with us"
            className="w-64 md:w-80 object-contain drop-shadow-md"
          />
        </div>

        {/* Right - Writing */}
        <div className="flex-1 text-center md:text-left text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Drive Your Journey With Ease
          </h2>
          <p className="text-sm md:text-base mb-4 leading-relaxed">
            Choose from a wide range of reliable cars at affordable prices. 
            Book today and experience comfort, convenience, and freedom 
            on every trip you take.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-full shadow hover:bg-gray-100 transition text-sm">
            Book Now
          </button>
        </div>

      </div>
    </div>
  );
};

export default BottomBanner;
