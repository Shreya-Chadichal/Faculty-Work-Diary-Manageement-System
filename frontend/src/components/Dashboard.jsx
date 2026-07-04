import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {

  const [timetable, setTimetable] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    if (!user) return;

    axios
      .get(`https://faculty-work-diary-manageement-system.onrender.com/api/timetable/${user.id}`)
      .then((res) => setTimetable(res.data))
      .catch((err) => console.log(err));

  }, [user]);

  if (!user) {

    return (
      <h2 style={{ padding: "20px" }}>
        Loading...
      </h2>
    );

  }

  return (

    <div
      style={{
        background: "#f4f6f8",
        minHeight: "100vh"
      }}
    >

      <Header />

      <div style={{ padding: "30px" }}>

        <h2
          style={{
            color: "#2c3e50",
            marginBottom: "15px"
          }}
        >
          Welcome, {user.name}
        </h2>

        {/* Faculty Card */}

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "25px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
          }}
        >

        <p
  style={{
    color: "#2c3e50",
    fontSize: "16px",
    marginBottom: "10px"
  }}
>
  📧 {user.email}
</p>

<p
  style={{
    color: "#2c3e50",
    fontSize: "16px",
    marginBottom: "10px"
  }}
>
  🏢 Department: {user.department || "MCA"}
</p>

<p
  style={{
    color: "#2c3e50",
    fontSize: "16px",
    marginBottom: "10px"
  }}
>
  👤 Role: {user.role}
</p>
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "15px"
            }}
          >

            <button
              style={orangeButton}
              onClick={() =>
                navigate('/leaveapply', {
                  state: { user }
                })
              }
            >
              Apply Leave
            </button>

            <button
              style={blueButton}
              onClick={() =>
                navigate('/profile', {
                  state: { user }
                })
              }
            >
              Profile
            </button>
              <button

style={blueButton}

onClick={()=>
navigate('/workdone')
}

>

Work Done Statement

</button>
          </div>

        </div>

        {/* Timetable */}

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
          }}
        >

          <h3 style={{ color: "#2c3e50" }}>
            Your Timetable
          </h3>

          <table style={tableStyle}>

            <thead>

              <tr style={headStyle}>
                <th style={headerCell}>Day</th>
                <th style={headerCell}>Subject</th>
                <th style={headerCell}>Time</th>
                <th style={headerCell}>Room</th>
                <th style={headerCell}>Topic</th>
                <th style={headerCell}>Present</th>
                <th style={headerCell}>Absent</th>
                <th style={headerCell}>Action</th>
              </tr>

            </thead>

            <tbody>

              {
                timetable.length === 0 ?

                  <tr>
                    <td
                      colSpan="8"
                      style={{
                        textAlign: "center",
                        padding: "20px",
                        color: "#2c3e50"
                      }}
                    >
                      No timetable data
                    </td>
                  </tr>

                  :

                  timetable.map((row, index) => (

                    <tr key={index}>

                      <td style={cellStyle}>{row.day}</td>

                      <td style={cellStyle}>{row.subject}</td>

                      <td style={cellStyle}>{row.time_slot}</td>

                      <td style={cellStyle}>{row.room}</td>

                      <td>

                        <input
                          style={inputStyle}
                          value={row.topic || ""}
                          onChange={(e) => {

                            const data = [...timetable];

                            data[index].topic =
                              e.target.value;

                            setTimetable(data);

                          }}
                        />

                      </td>

                      <td>

                        <input
                          type="number"
                          style={inputStyle}
                          value={row.present || ""}
                          onChange={(e) => {

                            const data = [...timetable];

                            data[index].present =
                              e.target.value;

                            setTimetable(data);

                          }}
                        />

                      </td>

                      <td>

                        <input
                          type="number"
                          style={inputStyle}
                          value={row.absent || ""}
                          onChange={(e) => {

                            const data = [...timetable];

                            data[index].absent =
                              e.target.value;

                            setTimetable(data);

                          }}
                        />

                      </td>

                     <td>

  <button
    style={saveButton}
    onClick={() => {

      axios.post(

        'https://faculty-work-diary-manageement-system.onrender.com/api/workdiary/save',

        {
          timetable_id: row.id,
          topic: row.topic || "",
          present: Number(row.present) || 0,
          absent: Number(row.absent) || 0,
          remarks: ""
        }

      )

      .then(() => {

        alert("Saved Successfully");

      })

      .catch((err) => {

        console.log(err.response?.data);

        alert("Error Saving Work Diary");

      });

    }}
  >

    Save

  </button>

</td>

                    </tr>

                  ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

/* STYLES */

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse"
};

const headStyle = {
  background: "#ecf0f1"
};

const headerCell = {
  padding: "12px",
  color: "#2c3e50",
  fontWeight: "bold",
  textAlign: "left"
};

const cellStyle = {
  padding: "12px",
  color: "#2c3e50",
  borderBottom: "1px solid #ddd",
  fontWeight: "500"
};

const inputStyle = {
  padding: "7px",
  width: "100%",
  border: "1px solid #ccc",
  borderRadius: "5px",
  color: "#000",
  backgroundColor: "#fff"
};

const saveButton = {
  background: "#27ae60",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer"
};

const orangeButton = {
  background: "#d35400",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer"
};

const blueButton = {
  background: "#2980b9",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Dashboard;