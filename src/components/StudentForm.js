import React, { useState, useEffect } from 'react';

function StudentForm({ fetchStudents, editingStudent, setEditingStudent }) {
    const [firstname, setFirstname] = useState('');
    const [course, setCourse] = useState('');

    // Fill the form when editing a student
    useEffect(() => {
        if (editingStudent) {
            setFirstname(editingStudent.firstname);
            setCourse(editingStudent.course);
        }
    }, [editingStudent]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if editing or adding
        const url = editingStudent
            ? `http://localhost:3000/api/students/${editingStudent._id}`
            : 'http://localhost:3000/api/students';

        const method = editingStudent ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ firstname, course }),
        });

        if (response.ok) {
            fetchStudents();

            // Clear input fields
            setFirstname('');
            setCourse('');

            // Exit edit mode
            setEditingStudent(null);

            if (editingStudent) {
                alert('Student updated successfully!');
            } else {
                alert('Student added successfully!');
            }
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setEditingStudent(null);
        setFirstname('');
        setCourse('');
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                border: '1px solid #ccc',
                padding: '15px',
                borderRadius: '8px',
            }}
        >
            <h3>
                {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h3>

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

            {/* Submit / Update Button */}
            <button
                type="submit"
                style={{
                    marginLeft: '10px',
                    backgroundColor: editingStudent ? '#28a745' : '#007bff',
                    color: 'white',
                }}
            >
                {editingStudent ? 'Update' : 'Submit'}
            </button>

            {/* Cancel Button */}
            {editingStudent && (
                <button
                    type="button"
                    onClick={handleCancel}
                    style={{
                        marginLeft: '5px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                    }}
                >
                    Cancel
                </button>
            )}
        </form>
    );
}

export default StudentForm;