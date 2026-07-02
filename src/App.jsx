import { useState, useEffect } from 'react'
import PatientCard from "./PatientCard";
import Sidebar from './Components/Sidebar';

import './App.css'

function App() {
  const [patients, setPatients] = useState([]); // because data is fetched from API
  const [query, setQuery] = useState(''); // query is what is typed in search bar


  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setPatients(data));  // set data to patients array
  }, []);


  const filteredPatients = patients.filter(patient => {
    patient.name.toLowerCase().includes(query.toLowerCase());
  })

  return (
    <>
      <section id="center">
        <div className="flex h-screen">
          <Sidebar query={query} setQuery={setQuery} />
          <PatientCard patients={filteredPatients} />
        </div>
      </section>
    </>
  )
}

export default App
