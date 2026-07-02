import { useState, useEffect } from 'react';


function Sidebar({ query, setQuery }) {
    return (
        <input value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patient" />
    );
}

export default Sidebar;
