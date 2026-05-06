import React, { useState, useEffect } from 'react';

function StudentForm({ fetchStudents, editingStudent, setEditingStudent }) {
    const [firstname, setFirstname] = useState('');
    const [course, setCourse] = useState('');

    // PART 4: Use useEffect to fill the form when "editingStudent" changes
    useEffect(() => {
        if (editingStudent) {
            setFirstname(editingStudent.firstname);
            setCourse(editingStudent.course);
        }
    }, [editingStudent]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Determine if we are updating or creating
        const url = editingStudent 
            ? `http://localhost:3000/api/students/${editingStudent._id}` 
            : 'http://localhost:3000/api/students';
        
        const method = editingStudent ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ firstname, course }),
        });

        if (response.ok) {
            fetchStudents(); // Refresh the list
            setFirstname(''); // Clear fields
            setCourse('');
            setEditingStudent(null); // Reset back to "Create" mode
            if (editingStudent) alert("Student updated successfully!");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h3>{editingStudent ? "Edit Student" : "Add New Student"}</h3>
            <input
                type="text"
                placeholder="First Name"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
                style={{ marginLeft: '10px' }}
            />
            <button type="submit" style={{ marginLeft: '10px', backgroundColor: editingStudent ? '#28a745' : '#007bff', color: 'white' }}>
                {editingStudent ? "Update" : "Submit"}
            </button>
            
            {/* Add a Cancel button if in Edit mode */}
            {editingStudent && (
                <button 
                    type="button" 
                    onClick={() => { setEditingStudent(null); setFirstname(''); setCourse(''); }}
                    style={{ marginLeft: '5px' }}
                >
                    Cancel
                </button>
            )}
        </form>
    );
}

export default StudentForm;