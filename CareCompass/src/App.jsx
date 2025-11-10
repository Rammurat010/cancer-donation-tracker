import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import DonationsList from "./components/DonationsList";
import Navigation from "./components/Navigation";

function App() {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/donations" element={<DonationsList />} />
      </Routes>
    </div>
  );
}

export default App;
