import React, { useState, useMemo, useCallback } from "react";
import PatientCard from "../components/PatientCard";

function Patients() {
  console.log("Patients Component Rendered");

  const [search, setSearch] = useState("");

  const patients = useMemo(()=>[
    { id: 1, name: "Arun", age: 24, condition: "Fever" },
    { id: 2, name: "Kavin", age: 32, condition: "Diabetes" },
    { id: 3, name: "Priya", age: 27, condition: "Cold" },
    { id: 4, name: "Divya", age: 21, condition: "Asthma" },
    { id: 5, name: "Rahul", age: 35, condition: "Migraine" },
    { id: 6, name: "Sneha", age: 29, condition: "Allergy" },
    { id: 7, name: "Vikram", age: 41, condition: "BP" },
    { id: 8, name: "Meena", age: 30, condition: "Fever" },
    { id: 9, name: "Ajay", age: 26, condition: "Cold" },
    { id: 10, name: "Rani", age: 38, condition: "Diabetes" },
    { id: 11, name: "Suresh", age: 44, condition: "Asthma" },
    { id: 12, name: "Anitha", age: 25, condition: "Fever" }
  ],[] );

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleClick = useCallback(() => {
    alert("Search Optimized using useCallback");
  }, []);

  const filteredPatients = useMemo(() => {
    console.log("Filtering Patients...");
    
    return patients.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <h1>👨‍⚕️ Patients</h1>

      <input
        type="text"
        placeholder="Search Patient..."
        value={search}
        onChange={handleSearch}
        className="search"
      />

      <button className="btn" onClick={handleClick}>
        Check Optimization
      </button>

      <div className="grid">
        {filteredPatients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
          />
        ))}
      </div>
    </div>
  );
}

export default Patients;