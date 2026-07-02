import { useState, useEffect } from 'react'
import PatientCard from "./Components/PatientCard";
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
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 ">
        <div class="bg-slate-100 p-8 md:col-span-1">
          <Sidebar query={query} setQuery={setQuery} patients={filteredPatients}/>
        </div>
        <div class="bg-white p-8 md:col-span-3 shadow">          
        <PatientCard patients={filteredPatients} />
        </div>
      </div>
    </>
  )
}

export default App
