import React from "react";

function mapConditionClass(condition){
  if(!condition) return 'default';
  const c = condition.toLowerCase();
  if(c.includes('fever')) return 'fever';
  if(c.includes('diabetes')) return 'diabetes';
  if(c.includes('cold')) return 'cold';
  if(c.includes('asthma')) return 'asthma';
  if(c.includes('migraine')) return 'migraine';
  return 'default';
}

function PatientCard({ patient }) {
  console.log("Patient Card Rendered:", patient.name);

  const initials = patient.name ? patient.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() : 'P';
  const badgeClass = mapConditionClass(patient.condition);

  return (
    <div className="card patient-card">
      <div className="avatar">{initials}</div>

      <div className="info">
        <h3>{patient.name}</h3>
        <div className="muted">Age {patient.age}</div>
      </div>

      <div style={{marginLeft:'auto'}}>
        <span className={`badge ${badgeClass}`}>{patient.condition}</span>
      </div>
    </div>
  );
}

export default React.memo(PatientCard);