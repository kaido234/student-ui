import React from 'react';

// Added setEditingStudent to the destructured props
function StudentList({ students, fetchStudents, setEditingStudent }) {

    // Delete function with Cancel confirmation
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        // If user clicks Cancel
        if (!confirmDelete) {
            return;
        }

        // Proceed with deletion
        const response = await fetch(
            `http://localhost:3000/api/students/${id}`,
            {
                method: 'DELETE',
            }
        );

        if (response.ok) {
            alert("Student deleted successfully!");
            fetchStudents(); // Refresh the list
        } else {
            alert("Failed to delete student from database");
        }
    };

    return (
        <div style={{ marginTop: '20px' }}>
            <h3>Student List</h3>

            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {students.map((student) => (
                    <li
                        key={student._id}
                        style={{
                            marginBottom: '10px',
                            padding: '10px',
                            borderBottom: '1px solid #ddd',
                        }}
                    >
                        <strong>{student.firstname}</strong> - {student.course}

                        {/* Edit Button */}
                        <button
                            onClick={() => setEditingStudent(student)}
                            style={{
                                marginLeft: '15px',
                                backgroundColor: '#ffc107',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '5px 10px',
                                cursor: 'pointer',
                            }}
                        >
                            Edit
                        </button>

                        {/* Delete Button */}
                        <button
                            onClick={() => handleDelete(student._id)}
                            style={{
                                marginLeft: '10px',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '5px 10px',
                                cursor: 'pointer',
                            }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default StudentList;