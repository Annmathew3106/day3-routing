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
 
  <Route path="/home" element={<Home />} />    {/* Home page */}
  <Route path="/about" element={<About />} />
  <Route path="/events" element={<Events />} />
</Routes>

    </>
  );
}

export default App;
