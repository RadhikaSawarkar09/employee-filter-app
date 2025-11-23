import React, { useState } from 'react';
import './App.css';

const employees = [
  { id: 1, name: 'Alice Johnson', department: 'Tech', position: 'Software Engineer' },
  { id: 2, name: 'Bob Smith', department: 'HR', position: 'HR Manager' },
  { id: 3, name: 'Charlie Brown', department: 'Tech', position: 'DevOps Engineer' },
  { id: 4, name: 'Diana Prince', department: 'Finance', position: 'Accountant' },
  { id: 5, name: 'Ethan Hunt', department: 'Tech', position: 'Frontend Developer' }
];

function App() {
  const [selectedDept, setSelectedDept] = useState('All');

  const filteredEmployees = selectedDept === 'All'
    ? employees
    : employees.filter(emp => emp.department === selectedDept);

  return (
    <div className="App">
      <h2>Welcome Employee Data</h2>

      <select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
        <option value="All">All</option>
        <option value="Tech">Tech</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Department</th>
            <th>Position</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map((emp, index) => (
            <tr key={emp.id}>
              <td>{index + 1 < 10 ? `0${index + 1}` : index + 1}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
