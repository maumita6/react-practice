import { useState, useEffect } from 'react';


function Sidebar({ query, setQuery, patients }) {
    return (
        <>
            <input value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search patient123" />
            {
                patients.map(patient => (
                    <div key={patient.id}>{patient.name}</div>
                ))
            }
        </>
    );
}

export default Sidebar;
