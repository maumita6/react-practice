import { useState, useEffect } from 'react'
import PatientCard from "./Components/PatientCard";
import Sidebar from './Components/Sidebar';

function App() {
  const [patients, setPatients] = useState([]); // because data is fetched from API
  const [query, setQuery] = useState(''); // query is what is typed in search bar
  const [selectedPatient, setSelectedPatient] = useState(null); // because data is fetched from API


  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setPatients(data));  // set data to patients array
  }, []);


 

  const filteredPatients = patients.filter(patient => 
     patient.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 ">

        <div className="bg-slate-100 p-8 md:col-span-1">
          <Sidebar query={query} setQuery={setQuery} 
          patients={filteredPatients} 
          selectedPatient = {selectedPatient} 
          setselectedPatient = {setselectedPatient} />
        </div>

        <div className="bg-white p-8 md:col-span-3 shadow">          
        <PatientCard patients={filteredPatients} selectedPatient={selectedPatient} />
        </div>

      </div>
    </>
  )
}

export default App
