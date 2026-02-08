import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import City from "./pages/City"; // Pastikan penulisan Capital 'C' sesuai nama file
import Destination from "./pages/Destination";
 
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:city" element={<City />} />
        <Route path="/destination/:city/:id" element={<Destination />} />
      </Routes>
    </Router>
  );
}

export default App;