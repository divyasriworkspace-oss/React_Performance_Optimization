import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

const Patients = lazy(() => import("./pages/Patients"));
const Doctors = lazy(() => import("./pages/Doctors"));

function App() {
  console.log("App Rendered");

  return (
    <BrowserRouter>
      <div className="container">

        <nav className="navbar">
          <h2><span className="logo">🏥</span> HealthCare Pro</h2>

          <nav>
            <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink>
            <NavLink to="/patients" className={({isActive}) => isActive ? 'active' : ''}>Patients</NavLink>
            <NavLink to="/doctors" className={({isActive}) => isActive ? 'active' : ''}>Doctors</NavLink>
          </nav>
        </nav>

        <Suspense fallback={<h2>Loading...</h2>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/doctors" element={<Doctors />} />
          </Routes>
        </Suspense>

      </div>
    </BrowserRouter>
  );
}

export default App;