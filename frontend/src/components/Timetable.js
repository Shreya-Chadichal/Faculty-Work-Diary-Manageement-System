import React, { useEffect, useState } from 'react';
import axios from 'axios';
import WorkDiaryForm from './WorkDiaryForm';

function Timetable({ facultyId }) {
  const [data, setData] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);

  useEffect(() => {
    axios.get('https://faculty-work-diary-manageement-system.onrender.com/api/timetable')
      .then(res => {
        const filtered = res.data
          .filter(item => item.faculty_id === facultyId)
          .map(item => ({ ...item, diary: null })); // 🔥 add diary field
        setData(filtered);
      });
  }, [facultyId]);

const handleSave = (entry) => {
  const updated = data.map(item => {
    if (item.id === entry.timetable_id) { // ✅ PERFECT MATCH
      return { ...item, diary: entry };
    }
    return item;
  });

  setData(updated);
};
  return (
    <div className="card p-4">
      <h3 className="mb-3">Your Timetable</h3>

      <table className="table">
        <thead>
          <tr>
            <th>Day</th>
            <th>Subject</th>
            <th>Time</th>
            <th>Room</th>
            <th>Topic Covered</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>

        <tbody>
          {data.map(item => (
            <tr
              key={item.id}
              onClick={() => setSelectedClass(item)}
            >
              <td>{item.day}</td>
              <td>{item.subject}</td>
              <td>{item.start_time} - {item.end_time}</td>
              <td>{item.room}</td>

              {/* 🔥 DIARY DATA */}
              <td>{item.diary?.portion_covered || '-'}</td>
              <td>{item.diary?.students_present || '-'}</td>
              <td>{item.diary?.students_absent || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FORM */}
      {selectedClass && (
        <WorkDiaryForm
          selectedClass={selectedClass}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default Timetable;