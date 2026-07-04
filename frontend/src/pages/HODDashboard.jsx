import React, { useEffect, useState } from 'react';
import axios from 'axios';

function HODDashboard({ user }) {

  const [requests, setRequests] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [subjectList, setSubjectList] = useState([]);

  const [facultyId, setFacultyId] = useState('');
  const [subjectId, setSubjectId] = useState('');

  useEffect(() => {

    fetchLeaves();
    fetchFaculty();
    fetchSubjects();

  }, []);

  // ================= LEAVES =================

  const fetchLeaves = () => {

    axios.get(
      'https://faculty-work-diary-manageement-system.onrender.com/api/leave'
    )

    .then((res) => {

      setRequests(res.data);

    })

    .catch((err) => {

      console.log(err);

    });

  };

  // ================= FACULTY =================

  const fetchFaculty = () => {

    axios.get(
      'https://faculty-work-diary-manageement-system.onrender.com/api/hod/faculty'
    )

    .then((res) => {

      setFacultyList(res.data);

    })

    .catch((err) => {

      console.log(err);

    });

  };

  // ================= SUBJECTS =================

  const fetchSubjects = () => {

    axios.get(
      'https://faculty-work-diary-manageement-system.onrender.com/api/hod/subjects'
    )

    .then((res) => {

      setSubjectList(res.data);

    })

    .catch((err) => {

      console.log(err);

    });

  };

  // ================= ASSIGN SUBJECT =================

  const assignSubject = () => {

    if (!facultyId || !subjectId) {

      alert("Select Faculty and Subject");
      return;

    }

    axios.post(
      'https://faculty-work-diary-manageement-system.onrender.com/api/hod/assign-subject',
      {
        faculty_id: facultyId,
        subject_id: subjectId,
        assigned_by: user.id
      }
    )

    .then((res) => {

      alert(res.data.message);

      setFacultyId('');
      setSubjectId('');

    })

    .catch((err) => {

      alert(
        err.response?.data?.message ||
        "Error"
      );

    });

  };

  // ================= APPROVE =================

  const approve = (id) => {

    axios.put(
      `https://faculty-work-diary-manageement-system.onrender.com/api/leave/approve/${id}`
    )

    .then(() => {

      alert("Leave Approved");

      fetchLeaves();

    });

  };

  // ================= REJECT =================

  const reject = (id) => {

    axios.put(
      `https://faculty-work-diary-manageement-system.onrender.com/api/leave/reject/${id}`
    )

    .then(() => {

      alert("Leave Rejected");

      fetchLeaves();

    });

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "30px"
      }}
    >

      {/* HEADER CARD */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          marginBottom: "25px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
        }}
      >

        <h1
          style={{
            margin: 0,
            color: "#4F8A92"
          }}
        >
          Welcome {user.name}
        </h1>

        <p
          style={{
            color: "#666",
            marginTop: "10px"
          }}
        >
          Head of Department Dashboard
        </p>

      </div>

      {/* SUBJECT ASSIGNMENT CARD */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          marginBottom: "25px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
        }}
      >

        <h2
          style={{
            color: "#4F8A92",
            marginTop: 0
          }}
        >
          Subject Allocation
        </h2>

        <select
          value={facultyId}
          onChange={(e) =>
            setFacultyId(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd"
          }}
        >

          <option value="">
            Select Faculty
          </option>

          {
            facultyList.map((faculty) => (

              <option
                key={faculty.id}
                value={faculty.id}
              >
                {faculty.name}
              </option>

            ))
          }

        </select>

        <select
          value={subjectId}
          onChange={(e) =>
            setSubjectId(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "10px",
            border: "1px solid #ddd"
          }}
        >

          <option value="">
            Select Subject
          </option>

          {
            subjectList.map((subject) => (

              <option
                key={subject.id}
                value={subject.id}
              >
                SEM {subject.semester}
                {" - "}
                {subject.subject_code}
                {" - "}
                {subject.subject_name}
              </option>

            ))
          }

        </select>

        <button
          onClick={assignSubject}
          style={{
            background: "#4F8A92",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600"
          }}
        >
          Assign Subject
        </button>

      </div>

      {/* LEAVE REQUESTS */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
        }}
      >

        <h2
          style={{
            color: "#4F8A92",
            marginTop: 0
          }}
        >
          Leave Notifications
        </h2>

        {

          requests.length === 0

            ?

            <p>No leave requests found.</p>

            :

            requests.map((r) => (

              <div
                key={r.id}
                style={{
                  background: "#fafafa",
                  border: "1px solid #e5e7eb",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "15px"
                }}
              >

                <p>
                  <b>Name:</b> {r.name}
                </p>

                <p>
                  <b>Email:</b> {r.email}
                </p>

                <p>
                  <b>Date:</b> {r.leave_date}
                </p>

                <p>
                  <b>Reason:</b> {r.reason}
                </p>

                <p>
                  <b>Status:</b> {r.status}
                </p>

                <button
                  onClick={() => approve(r.id)}
                  style={{
                    background: "#4F8A92",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    cursor: "pointer"
                  }}
                >
                  Approve
                </button>

                <button
                  onClick={() => reject(r.id)}
                  style={{
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    marginLeft: "10px",
                    cursor: "pointer"
                  }}
                >
                  Reject
                </button>

              </div>

            ))

        }

      </div>

    </div>

  );

}

export default HODDashboard;