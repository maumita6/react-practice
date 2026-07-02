import { useState, useEffect } from 'react';


function PatientCard({ patients, selectedPatient }) {
  console.log(patients);

  if (!patients) {
    return <p>Select a patient</p>;
  }

  const isSelected = selectedPatient?.id === patient.id;

  return (
    <>
      if (!selectedPatient) {
        patients.map(patient => (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-12" key={patient.id}>
            <div className="bg-slate-50 p-4 rounded">{patient.name}</div>
            <div className="bg-slate-100 p-4 rounded">{patient.email}</div>
            <div className="bg-blue-100 p-4 rounded">{patient.username}</div>
          </div>
        ))
      }
      if (selectedPatient) {
         selectedPatient.map(patient => (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-12" key={patient.id}>
            <div className="bg-slate-50 p-4 rounded">{patient.name}</div>
            <div className="bg-slate-100 p-4 rounded">{patient.email}</div>
            <div className="bg-blue-100 p-4 rounded">{patient.username}</div>
          </div>
        ))
      }
    </>
  )
}

export default PatientCard;
