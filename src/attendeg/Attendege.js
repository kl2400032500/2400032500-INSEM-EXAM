import React, { useState } from "react";

const studentsList = [
  "Alice",
  "Bob",
  "Charlie",
  "David",
  "Eva"
];

function Attendege() {
  const [presentStudents, setPresentStudents] = useState([]);

  const handleCheckboxChange = (student) => {
    setPresentStudents((prev) =>
      prev.includes(student)
        ? prev.filter((s) => s !== student)
        : [...prev, student]
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Attendance Tracker</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {studentsList.map((student) => (
          <li key={student}>
            <label>
              <input
                type="checkbox"
                checked={presentStudents.includes(student)}
                onChange={() => handleCheckboxChange(student)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <p>Total Present: {presentStudents.length}</p>
    </div>
  );
}

export default Attendege;
