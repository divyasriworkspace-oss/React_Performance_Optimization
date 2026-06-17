import React, { useState, useMemo, useCallback } from "react";
import PatientCard from "../components/PatientCard";
import { patients} from "../data";
import SearchBar from "../components/SearchBar";
import ActionButton from "../components/ActionButton";

function Patients() {
  console.log("Patients Component Rendered");

  const [search, setSearch] = useState("");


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

      <SearchBar
        search={search}
        handleSearch={handleSearch}
      />
      
      <ActionButton handleClick={handleClick} />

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