import { useState, useEffect } from 'react';


function PatientCard({ patients }) {
console.log(patients);
  return (
    <>
    
      {
        patients.map(patient => (
          <div key={patient.id}>{patient.name}</div>
        ))
      }
    </>
  )
}

export default PatientCard;
