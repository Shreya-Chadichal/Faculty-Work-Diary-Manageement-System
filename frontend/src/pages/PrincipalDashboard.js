import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PrincipalDashboard({ user }) {

  const [faculty, setFaculty] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [principal, setPrincipal] = useState(null);

  const [stats, setStats] = useState({
    facultyCount: 0,
    departmentCount: 0,
    leaveCount: 0,
    diaryCount: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      const facultyRes = await axios.get(
        'https://faculty-work-diary-manageement-system.onrender.com/api/principal/faculty'
      );

      const deptRes = await axios.get(
        'https://faculty-work-diary-manageement-system.onrender.com/api/principal/departments'
      );

      const leaveRes = await axios.get(
        'https://faculty-work-diary-manageement-system.onrender.com/api/principal/leaves'
      );

      const statsRes = await axios.get(
        'https://faculty-work-diary-manageement-system.onrender.com/api/principal/stats'
      );

      const principalRes = await axios.get(
        'https://faculty-work-diary-manageement-system.onrender.com/api/principal/principal-profile'
      );

      setFaculty(facultyRes.data);
      setDepartments(deptRes.data);
      setLeaves(leaveRes.data);
      setPrincipal(principalRes.data);

      setStats({
        facultyCount: Number(statsRes.data.facultyCount || 0),
        departmentCount: Number(statsRes.data.departmentCount || 0),
        leaveCount: Number(statsRes.data.leaveCount || 0),
        diaryCount: Number(statsRes.data.diaryCount || 0)
      });

    } catch (err) {
      console.log("Dashboard Error:", err);
    }
  };

  return (

    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}
    >

      <h1
        style={{
          color: "#111827"
        }}
      >
        Welcome Principal
      </h1>

      <h3
        style={{
          color: "#4b5563",
          marginBottom: "30px"
        }}
      >
        {user?.name}
      </h3>

      {principal && (

        <div
          style={{
            background: "#2b91d1",
            borderRadius: "15px",
            padding: "40px",
            marginBottom: "30px",
            color: "white",
            textAlign: "center"
          }}
        >

          <h1
            style={{
              color: "white",
              marginBottom: "20px"
            }}
          >
            {principal.name}
          </h1>

          <h3
            style={{
              color: "white",
              fontWeight: "normal",
              marginBottom: "35px"
            }}
          >
            Principal & Professor,
            Department of Industrial Engineering
            and Management
          </h3>

          <p style={{ fontSize: "20px" }}>
            📍 RV College of Engineering,
            Mysuru Road, Bengaluru - 560059
          </p>

          <p style={{ fontSize: "20px" }}>
            📞 91-080-68188110
          </p>

          <p style={{ fontSize: "20px" }}>
            ✉️ principal@rvce.edu.in
          </p>

        </div>

      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "30px"
        }}
      >

        <Card
          title="Total Faculty"
          value={stats.facultyCount}
          color="#2563eb"
        />

        <Card
          title="Departments"
          value={stats.departmentCount}
          color="#10b981"
        />

        <Card
          title="Leave Requests"
          value={stats.leaveCount}
          color="#f59e0b"
        />

        <Card
          title="Work Diary Entries"
          value={stats.diaryCount}
          color="#8b5cf6"
        />

      </div>

      <div style={sectionStyle}>

        <h2 style={headingStyle}>
          Faculty Profiles
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>
            <tr>
              <th style={th}>ID</th>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Role</th>
              <th style={th}>Department</th>
            </tr>
          </thead>

          <tbody>

            {faculty.map((f) => (

              <tr key={f.id}>
                <td style={td}>{f.id}</td>
                <td style={td}>{f.name}</td>
                <td style={td}>{f.email}</td>
                <td style={td}>{f.role}</td>
                <td style={td}>{f.department}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div style={sectionStyle}>

        <h2 style={headingStyle}>
          Departments
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px"
          }}
        >

          {departments.map((dept) => (

            <div
              key={dept.id}
              style={{
                background: "#dbeafe",
                color: "#1e3a8a",
                padding: "10px 20px",
                borderRadius: "30px",
                fontWeight: "600"
              }}
            >
              {dept.name}
            </div>

          ))}

        </div>

      </div>

      <div style={sectionStyle}>

        <h2 style={headingStyle}>
          Leave Requests
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>
            <tr>
              <th style={leaveTh}>Faculty</th>
              <th style={leaveTh}>Date</th>
              <th style={leaveTh}>Status</th>
            </tr>
          </thead>

          <tbody>

            {leaves.map((leave) => (

              <tr key={leave.id}>
                <td style={td}>
                  {leave.name || leave.faculty_id}
                </td>
                <td style={td}>
                  {leave.leave_date}
                </td>
                <td style={td}>
                  {leave.status}
                </td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

function Card({ title, value, color }) {

  return (

    <div
      style={{
        background: "white",
        borderLeft: `6px solid ${color}`,
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}
    >

      <h4
        style={{
          margin: 0,
          color: "#6b7280"
        }}
      >
        {title}
      </h4>

      <h1
        style={{
          marginTop: "10px",
          color: color
        }}
      >
        {value}
      </h1>

    </div>

  );
}

const sectionStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "15px",
  marginBottom: "30px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const headingStyle = {
  color: "#111827",
  marginBottom: "20px"
};

const th = {
  backgroundColor: "#1f2937",
  color: "#ffffff",
  padding: "14px",
  textAlign: "left",
  fontWeight: "bold"
};

const leaveTh = {
  backgroundColor: "#dc2626",
  color: "#ffffff",
  padding: "14px",
  textAlign: "left",
  fontWeight: "bold"
};

const td = {
  padding: "14px",
  color: "#111827",
  borderBottom: "1px solid #e5e7eb"
};

export default PrincipalDashboard;