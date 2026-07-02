import { useState, useEffect } from 'react';


function PatientCard({ patients }) {

  return (
    <>
      <section id="center">
        {
          patients.map(patient => (
            <div key={patient.id}>{patient.name}</div>
          ))
        }
      </section>
    </>
  )
}

export default PatientCard;
