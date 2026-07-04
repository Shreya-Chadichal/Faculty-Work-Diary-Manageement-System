import React, { useState } from 'react';
import axios from 'axios';

function WorkDiaryForm({ selectedClass, onSave }) {
  const [topic, setTopic] = useState('');
  const [present, setPresent] = useState('');
  const [absent, setAbsent] = useState('');
  const [remarks, setRemarks] = useState('');

  const handleSubmit = async () => {
    try {
      const res = await axios.post('https://faculty-work-diary-manageement-system.onrender.com/api/workdiary/add', {
        faculty_id: selectedClass.faculty_id,
        date: new Date(),
        time: selectedClass.start_time,
        class: selectedClass.class_id,
        course: selectedClass.subject,
        portion_covered: topic,
        students_present: present,
        students_absent: absent,
        remarks
      });

      alert('Saved ✅');

      onSave({
  ...res.data,
  timetable_id: selectedClass.id   // ✅ ADD THIS
});

      setTopic('');
      setPresent('');
      setAbsent('');
      setRemarks('');

    } catch (err) {
      alert('Error');
    }
  };

  return (
    <div className="card p-4 mt-4">
      <h4 className="mb-3">Work Diary Entry</h4>

      <textarea
        className="form-control mb-2"
        placeholder="Topic Covered"
        value={topic}
        onChange={e => setTopic(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Students Present"
        value={present}
        onChange={e => setPresent(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Students Absent"
        value={absent}
        onChange={e => setAbsent(e.target.value)}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Remarks"
        value={remarks}
        onChange={e => setRemarks(e.target.value)}
      />

      <button className="btn btn-primary w-100" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default WorkDiaryForm;