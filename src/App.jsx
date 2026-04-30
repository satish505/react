import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Menu from "./pages/Menu/Menu";
import Veg from "./pages/Menu/Veg";
import NonVeg from "./pages/Menu/NonVeg";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />

        {/* Nested Routing */}
        <Route path="/menu" element={<Menu />}>
          <Route path="veg" element={<Veg />} />
          <Route path="nonveg" element={<NonVeg />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;