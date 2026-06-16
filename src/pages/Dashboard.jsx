import React, { useMemo } from "react";

function Dashboard() {
  console.log("Dashboard Rendered");

  const patients = 12;
  const doctors = 5;

  const totalPatients = useMemo(() => {
    console.log("Calculating Patients");
    return patients;
  }, [patients]);

  const totalDoctors = useMemo(() => {
    console.log("Calculating Doctors");
    return doctors;
  }, [doctors]);

  return (
    <div>
      <h1>📊 Dashboard</h1>

      <div className="dashboard">

        <div className="stat-card">
          <h2>{totalPatients}</h2>
          <p>Total Patients</p>
        </div>

        <div className="stat-card">
          <h2>{totalDoctors}</h2>
          <p>Total Doctors</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;