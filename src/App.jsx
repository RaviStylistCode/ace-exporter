import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home"
import About from "./pages/About"
import Products from "./pages/Products"
import Category from "./pages/Category"
import Careers from "./pages/Careers"
import Contact from "./pages/Contact"
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/category" element={<Category />} />
        {/* <Route path="/certificates" element={<Certificates />} />
        <Route path="/brochure" element={<Brochure />} /> */}
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
