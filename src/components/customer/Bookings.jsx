import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCustomerBookings } from "../../store/customerSlice";
import axios from "../../utils/axios";
import toast from "react-hot-toast";

const Bookings = () => {
  const dispatch = useDispatch();
  const customerBookings = useSelector(
    (store) => store.customer.customerBookings || []
  );
  const [loading, setLoading] = useState(false);

  const fetchOrderForCustomer = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.get("/api/rental/get-booking", {
        headers: { Authorization: `Bearer ${token}` },
      });

      dispatch(setCustomerBookings(res.data?.bookings || []));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error Fetching Bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderForCustomer();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6">My Bookings</h2>

      {loading ? (
        <div className="text-center text-gray-500">Loading...</div>
      ) : customerBookings.length === 0 ? (
        <div className="text-center text-gray-500">No bookings found.</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Car</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Owner</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Start Date</th>
                <th className="px-6 py-3 text-left text-sm font-medium">End Date</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Total Price</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Status</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customerBookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {booking.car?.maker} {booking.car?.model}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {booking.owner?.name || booking.owner?.email || "N/A"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {new Date(booking.startDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {new Date(booking.endDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                    ₹{booking.totalPrice}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded-full text-white text-xs font-semibold ${
                        booking.status === "Ongoing"
                          ? "bg-green-500"
                          : booking.status === "Completed"
                          ? "bg-gray-500"
                          : "bg-red-500"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded-full text-white text-xs font-semibold ${
                        booking.paymentStatus === "Paid"
                          ? "bg-green-500"
                          : booking.paymentStatus === "Offline"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {booking.paymentMethod} ({booking.paymentStatus})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Bookings;
