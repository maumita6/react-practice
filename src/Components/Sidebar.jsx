import { useState, useEffect } from 'react';


function Sidebar({ query, setQuery, patients }) {

  const highlightText = (text) => {
    if (!query) return text;

    const index = text
      .toLowerCase()
      .indexOf(query.toLowerCase());

    if (index === -1) return text;

    const before = text.slice(0, index);

    const match = text.slice(
      index,
      index + query.length
    );

    const after = text.slice(
      index + query.length
    );

    return (
      <>
        {before}
        <strong>{match}</strong>
        {after}
      </>
    );
  };

  return (
    <>
      <input value={query} className="border p-2 rounded"
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search patient" />

      {
        patients.map(patient => (
          <ul>
            <li key={patient.id} onClick={() => setSelectedPatient(patient)}
              className={isSelected ? "bg-blue-100 font-bold" : ""} >
              {highlightText(patient.name)}
            </li>
          </ul>
        ))
      }
    </>
  );
};

export default Sidebar;
