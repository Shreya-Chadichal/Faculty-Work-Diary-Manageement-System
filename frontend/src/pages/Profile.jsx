import React from 'react';
import { useLocation } from 'react-router-dom';

function Profile() {

  const location = useLocation();
  const user = location.state?.user;

  if (!user) {
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px"
        }}
      >
        No User Found
      </h2>
    );
  }

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        padding: "40px"
      }}
    >

      <h1
        style={{
          textAlign: "center",
          color: "#1e3c72",
          marginBottom: "40px",
          fontSize: "40px"
        }}
      >
        Faculty Profile
      </h1>

      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          background: "white",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          overflow: "hidden"
        }}
      >

        {/* HEADER */}

        <div
          style={{
            background: "#1e3c72",
            color: "white",
            padding: "25px",
            textAlign: "center"
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "32px"
            }}
          >
            {user.name}
          </h2>
        </div>

        {/* CONTENT */}

        <div
          style={{
            display: "flex",
            gap: "50px",
            padding: "40px"
          }}
        >



          {/* DETAILS */}

          <div style={{ flex: 1 }}>

            <div style={rowStyle}>
              <span style={labelStyle}>Designation</span>
              <span style={valueStyle}>
                {user.designation}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Qualification</span>
              <span style={valueStyle}>
                {user.qualification}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Experience</span>
              <span style={valueStyle}>
                {user.experience}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Area of Interest</span>
              <span style={valueStyle}>
                {user.area_of_interest}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Date of Joining RVCE</span>
              <span style={valueStyle}>
                {user.joining_date}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Department</span>
              <span style={valueStyle}>
                {user.department || "MCA"}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Email</span>
              <span style={valueStyle}>
                {user.email}
              </span>
            </div>

            <div style={rowStyle}>
              <span style={labelStyle}>Faculty ID</span>
              <span style={valueStyle}>
                {user.id}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 0",
  borderBottom: "1px solid #ddd",
  gap: "20px"
};

const labelStyle = {
  color: "#ff5722",
  fontWeight: "bold",
  fontSize: "18px",
  minWidth: "220px"
};

const valueStyle = {
  color: "#2c3e50",
  fontSize: "18px",
  textAlign: "right",
  flex: 1
};

export default Profile;