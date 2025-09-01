import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./components/customer/Home";
import Navbar from "./components/customer/Navbar";
import Footer from "./components/customer/Footer";
import Login from "./components/auth/Login";
import SignUp from "./components/auth/SignUp";
import Browse from "./components/customer/Browse";
import AllCars from "./components/customer/AllCars";
import CarDetail from "./components/customer/CarDetail";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Bookings from "./components/customer/Bookings";
import "./index.css"

function App() {

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[2vw]">
      <BrowserRouter>
        <Toaster />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/allcars" element={<AllCars />} />
          <Route
            path="/car/:id"
            element={
              <ProtectedRoute>
                <CarDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <Bookings />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
