import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Interiordesign from "./pages/Interiordesign.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Interiordesign />} />
      </Routes>
    </Router>
  );
};

export default App;
