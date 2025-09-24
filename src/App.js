import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App(){
  const [employees, setEmployees] = useState([]);
  useEffect(()=>{
    axios.get('/api/employees')
      .then(r=> setEmployees(r.data))
      .catch(e=> console.error('API error', e));
  },[]);
  return (
    <div style={{ padding: 24, fontFamily: 'Arial' }}>
      <h1>Employee Management (Demo)</h1>
      <p>This is a minimal React UI. Backend API: <code>/api/employees</code></p>
      <ul>
        {employees.length===0 ? <li>No employees — seed DB or call API.</li> : employees.map(emp=>(
          <li key={emp.id}>{emp.firstName} {emp.lastName} — {emp.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
