import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Navigation from "./components/Navigation.tsx";
import Footer from "./components/Footer.tsx";
import Menu from "./pages/Menu.tsx";
import Catering from "./pages/Catering.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";

function App() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />

      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/catering" element={<Catering />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
