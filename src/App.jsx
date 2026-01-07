import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Events from "./components/Events";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Front Page */}
        <Route
          path="/"
          element={
            <div className="front-page">
              <h1>
                Welcome to Hash AI – Experience the Future of Artificial Intelligence
              </h1>
            </div>
          }
        />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
      </Routes>
    </>
  );
}

export default App;
