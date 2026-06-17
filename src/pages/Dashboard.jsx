import React, { useMemo } from "react";
import {patients,doctors} from "../data";
import { useNavigate } from "react-router-dom";
function Dashboard() {
  const navigate = useNavigate();
  console.log("Dashboard Rendered");

  const totalPatients = useMemo(() => {
    console.log("Calculating Patients");
    return patients.length;
  }, []);

  const totalDoctors = useMemo(() => {
    console.log("Calculating Doctors");
    return doctors.length;
  }, []);

  return (
    <div>
      <h1>📊 Dashboard</h1>

      <div className="dashboard">

        <div className="stat-card">
          <h2>{totalPatients}</h2>
          <p>Total Patients</p>
        <button className="action-btn"
          onClick={() => navigate("/patients")}>
          View Patients
        </button>
        </div>

        <div className="stat-card">
          <h2>{totalDoctors}</h2>
          <p>Total Doctors</p>
        <button className="action-btn"
        onClick={() => navigate("/doctors")}>
          View Doctors
        </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;