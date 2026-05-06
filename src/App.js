import React, { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null); // PART 3: The Edit State

  // Function to fetch data (needed to refresh the UI after updates)
  const fetchStudents = async () => {
    const response = await fetch('http://localhost:3000/api/students');
    const data = await response.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Student Management System</h1>
      <hr />
      
      {/* PART 4: Passing Props to StudentForm */}
      <StudentForm 
        fetchStudents={fetchStudents} 
        editingStudent={editingStudent} 
        setEditingStudent={setEditingStudent} 
      />

      {/* PART 4: Passing Props to StudentList */}
      <StudentList 
        students={students} 
        fetchStudents={fetchStudents} 
        setEditingStudent={setEditingStudent} 
      />
    </div>
  );
}

export default App;