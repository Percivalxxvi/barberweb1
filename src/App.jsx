import React from "react";
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import Home from "../pages/Home.jsx";
import Home1 from "../pages/Home1.jsx";


const App = () => {
  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/" element={<Home1 />} />
      </Routes>
    </Router>
  );
}

export default App