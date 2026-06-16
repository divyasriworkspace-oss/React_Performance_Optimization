import React from "react";

function Doctors() {
  console.log("Doctors Component Rendered");

  const doctors = [
    "Dr. Raj",
    "Dr. Priya",
    "Dr. Kumar",
    "Dr. Arjun",
    "Dr. Meena"
  ];

  return (
    <div>
      <h1>🩺 Doctors</h1>

      <div className="grid">
        {doctors.map((doctor, index) => (
          <div key={index} className="card">
            <h3>{doctor}</h3>
            <p>Specialist</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;