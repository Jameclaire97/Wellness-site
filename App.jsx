import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import NavBar from "./components/NavBar";
import CustomCursor from "./components/CustomCursor";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Approach from "./pages/Approach";
import Testimonials from "./pages/Testimonials";
import Pricing from "./pages/Pricing";
import Booking from "./pages/Booking";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <div className="grain">
        <CustomCursor />
        <NavBar />
        <ScrollToTop />
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/about"     element={<About />} />
          <Route path="/services"  element={<Services />} />
          <Route path="/approach"  element={<Approach />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/pricing"   element={<Pricing />} />
          <Route path="/booking"   element={<Booking />} />
        </Routes>
      </div>
    </Router>
  );
}
