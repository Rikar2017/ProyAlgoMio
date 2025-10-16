import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar/navbar.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
