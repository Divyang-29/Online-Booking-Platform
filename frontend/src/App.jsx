import "./App.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

import HomeLayout from "./HomeScreen/HomeLayout";
import BookingPage from "./BookingPage/BookingPage";
import Contact from "./Contact/Contact";
import AuthPage from "../Auth/AuthPage";
import AboutPage from "./About/AboutPage";
import FlightLayout from "./Flight/FlightLayout";
import FlightDetails from "./Flight/FlightDetails";
import Flights from "./Flight/Flights";
import Rooms from "./Rooms/Rooms";
import HotelDetails from "./Rooms/HotelDetails";
import Destination from "./Destination/Destination";
import Services from "./Services/Services";
import ServiceDetails from "./ServiceDetails/ServiceDetails";
import Blogs from "./Blogs/Blogs";
import BlogDetails from "./Blogs/BlogDetails";
import Testimonial from "./Testimonial/Testimonial";
import Staff from "./Staff/Staff";
import Faq from "./Faq/Faq";
import PrivacyPolicy from "./PrivacyPolicy/PrivacyPolicy";
import TermsConditions from "./TermsConditions/TermsConditions";


// ADMIN
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/ AdminDashboard";
import BlogForm from "./admin/forms/BlogForm";
import ServiceForm from "./admin/forms/ServiceForm";
import StaffForm from "./admin/forms/StaffForm";
import FaqForm from "./admin/forms/FaqForm";
import DestinationForm from "./admin/forms/DestinationForm";
import TestimonialForm from "./admin/forms/TestimonialForm";
import PrivacyForm from "./admin/forms/PrivacyForm";
import TermsForm from "./admin/forms/TermsForm";
import AdminGuard from "./guards/AdminGuard";

function App() {
  return (
    <>
      <Routes>
        {/* ================= PUBLIC SITE ================= */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />

              <Routes>
                <Route path="/" element={<HomeLayout />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<AuthPage />} />
                <Route path="/register" element={<AuthPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/flight" element={<FlightLayout />} />
                <Route path="/flights" element={<Flights />} />
                <Route path="/flights/:id" element={<FlightDetails />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/hotels/:id" element={<HotelDetails />} />
                <Route path="/destination" element={<Destination />} />
                <Route path="/service" element={<Services />} />
                <Route path="/services/:id" element={<ServiceDetails />} />
                <Route path="/blog" element={<Blogs />} />
                <Route path="/blog/:id" element={<BlogDetails />} />
                <Route path="/testimonial" element={<Testimonial />} />
                <Route path="/staff" element={<Staff />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsConditions />} />
              </Routes>

              <Footer />
            </>
          }
        />

        {/* ================= ADMIN PANEL ================= */}
        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminLayout />
            </AdminGuard>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="blogs" element={<BlogForm />} />
          <Route path="services" element={<ServiceForm />} />
          <Route path="staff" element={<StaffForm />} />
          <Route path="faqs" element={<FaqForm />} />
          <Route path="destinations" element={<DestinationForm />} />
          <Route path="testimonials" element={<TestimonialForm />} />
          <Route path="privacy" element={<PrivacyForm />} />
          <Route path="terms" element={<TermsForm />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
