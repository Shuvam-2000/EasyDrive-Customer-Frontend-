import { useState, useEffect } from "react";
import axios from "../../utils/axios";
import toast from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";

const RentCar = ({ carId, pricePerDay }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Offline");
  const [loading, setLoading] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate()

  // calculate total price whenever startDate or endDate changes
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (end >= start) {
        const days =
          Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1; // inclusive days
        setTotalPrice(days * pricePerDay);
      } else {
        setTotalPrice(0);
      }
    }
  }, [startDate, endDate, pricePerDay]);

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!carId || !startDate || !endDate || !paymentMethod) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "/api/rental/rent-car",
        {
          carId,
          startDate,
          endDate,
          paymentMethod,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (paymentMethod === "Offline") {
        toast.success(res.data.message || "Booking Successful");
        navigate("/booking")
      }

      if (paymentMethod === "Online") {
        const { order, rentalData } = res.data;

        const options = {
          key: import.meta.env.VITE_RAZORPAY_API_KEY,
          amount: order.amount,
          currency: order.currency,
          name: "EasyDrive",
          description: "Car Booking Payment",
          order_id: order.id,
          handler: async function (response) {
            try {
              const verifyRes = await axios.post(
                "/api/rental/verify-payment",
                {
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  rentalData,
                },
                {
                  headers: { Authorization: `Bearer ${token}` },
                }
              );
              toast.success(verifyRes.data.message || "Payment Successful");
              navigate("/bookings")
            } catch (err) {
              toast.error(
                err.response?.data?.message || "Payment verification failed"
              );
            }
          },
          theme: { color: "#2563eb" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleBooking}
      className="mt-4 space-y-4 bg-gray-50 p-4 rounded-xl shadow-sm"
    >
      {/* Dates in grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Start Date</label>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            dateFormat="yyyy-MM-dd"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">End Date</label>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            dateFormat="yyyy-MM-dd"
            minDate={startDate || new Date()}
          />
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <label className="block text-sm font-medium mb-1">Payment Method</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="Offline">Offline</option>
          <option value="Online">Online</option>
        </select>
      </div>

      {/* Total Price */}
      {totalPrice > 0 && (
        <div className="text-lg font-semibold text-gray-800 bg-white p-3 rounded-lg border">
          Total Price: ₹{totalPrice}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
      >
        {loading ? "Processing..." : "Book Now"}
      </button>
    </form>
  );
};

export default RentCar;
