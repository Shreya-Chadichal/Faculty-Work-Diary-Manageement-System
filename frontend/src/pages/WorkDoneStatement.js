import React, { useEffect, useState } from 'react';
import axios from 'axios';

function WorkDoneStatement({ user }) {

  const [entries, setEntries] = useState([]);

  useEffect(() => {

    if (user) {

      axios
        .get(`https://faculty-work-diary-manageement-system.onrender.com/api/workdiary/faculty/${user.id}`)
        .then((res) => {
          setEntries(res.data);
        })
        .catch((err) => {
          console.log(err);
        });

    }

  }, [user]);

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "30px"
      }}
    >

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          padding: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
        }}
      >

        <h1
          style={{
            color: "#111827",
            marginBottom: "10px"
          }}
        >
          Work Done Statement
        </h1>

        <h3
          style={{
            color: "#4b5563",
            marginBottom: "20px"
          }}
        >
          Faculty : {user?.name}
        </h3>

        <hr style={{ marginBottom: "25px" }} />

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>

            <tr>

              <th style={tableHeader}>Date</th>
              <th style={tableHeader}>Subject</th>
              <th style={tableHeader}>Topic Covered</th>
              <th style={tableHeader}>Present</th>
              <th style={tableHeader}>Absent</th>
              <th style={tableHeader}>Remarks</th>

            </tr>

          </thead>

          <tbody>

            {entries.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "25px",
                    color: "#6b7280"
                  }}
                >
                  No Entries Found
                </td>

              </tr>

            ) : (

              entries.map((e) => (

                <tr key={e.id}>

                  <td style={tableCell}>
                    {e.entry_date?.substring(0, 10)}
                  </td>

                  <td style={tableCell}>
                    {e.subject}
                  </td>

                  <td style={tableCell}>
                    {e.topic}
                  </td>

                  <td style={tableCell}>
                    {e.present}
                  </td>

                  <td style={tableCell}>
                    {e.absent}
                  </td>

                  <td style={tableCell}>
                    {e.remarks}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

        <div
          style={{
            marginTop: "25px"
          }}
        >

          <button
            onClick={() => window.print()}
            style={{
              background: "#ea580c",
              color: "white",
              border: "none",
              padding: "12px 25px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "600"
            }}
          >
            Print Report
          </button>

        </div>

      </div>

    </div>

  );

}

const tableHeader = {
  background: "#1f2937",
  color: "#ffffff",
  padding: "14px",
  textAlign: "left",
  fontWeight: "bold",
  border: "1px solid #d1d5db"
};

const tableCell = {
  padding: "14px",
  color: "#111827",
  background: "#ffffff",
  border: "1px solid #e5e7eb"
};

export default WorkDoneStatement;
