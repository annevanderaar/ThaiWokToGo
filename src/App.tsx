import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Navigation from "./components/Navigation.tsx";
import Footer from "./components/Footer.tsx";

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
