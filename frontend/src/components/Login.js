import React, { useState } from 'react';
import axios from 'axios';
import logo from '../assets/rvce-logo.png';
import rvceGate from '../assets/rvce-gate.jpg';
import { useNavigate } from 'react-router-dom';

function Login({ setUser }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');

  const handleLogin = async () => {

    if (!email || !password || !role) {
      alert("Please select role and fill all fields");
      return;
    }

    try {

      const res = await axios.post(
        'https://faculty-work-diary-manageement-system.onrender.com/api/auth/login',
        {
          email,
          password,
          role
        }
      );

      setUser(res.data);

    } catch (err) {

      alert(
        err.response?.data ||
        "Login Failed"
      );

    }

  };

  return (

    <div
      style={{
        height: "100vh",
        background: "#f5f5f5",
        overflow: "hidden"
      }}
    >

      {/* HEADER */}

      <div
        style={{
          background: "white",
          height: "90px",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          gap: "20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
        }}
      >

        <img
          src={logo}
          alt="RVCE"
          style={{
            width: "65px",
            height: "65px",
            objectFit: "contain"
          }}
        />

        <div>

          <h1
            style={{
              margin: 0,
              color: "#3A3A3A",
              fontSize: "32px",
              fontWeight: "700"
            }}
          >
            RV College of Engineering
          </h1>

          <p
            style={{
              margin: "3px 0 0",
              color: "#777",
              fontSize: "15px"
            }}
          >
            Faculty Work Diary Management System
          </p>

        </div>

      </div>

      {/* MAIN SECTION */}

      <div
        style={{
          height: "calc(100vh - 90px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px"
        }}
      >

        <div
          style={{
            width: "1100px",
            height: "520px",
            background: "white",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            boxShadow: "0 15px 40px rgba(0,0,0,0.08)"
          }}
        >

          {/* LEFT SIDE */}

          <div
            style={{
              flex: 1,
              backgroundImage: `url(${rvceGate})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative"
            }}
          >

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to right, rgba(255,255,255,0.88), rgba(255,255,255,0.40))"
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "50px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              }}
            >

              <div
                style={{
                  width: "70px",
                  height: "4px",
                  background: "#4F8A92",
                  marginBottom: "20px"
                }}
              />

              <h1
                style={{
                  fontSize: "58px",
                  lineHeight: "1.1",
                  fontWeight: "300",
                  color: "#333",
                  margin: 0
                }}
              >
                Welcome
                <br />
                Back
              </h1>

              <p
                style={{
                  marginTop: "25px",
                  fontSize: "20px",
                  color: "#555",
                  lineHeight: "1.7",
                  maxWidth: "400px"
                }}
              >
                Manage attendance, work diary,
                leave applications and academic
                activities in one centralized
                platform.
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div
            style={{
              flex: 1,
              padding: "45px 50px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center"
            }}
          >

            <h2
              style={{
                margin: 0,
                fontSize: "42px",
                color: "#333"
              }}
            >
              Login
            </h2>

            <p
              style={{
                color: "#888",
                marginTop: "10px",
                marginBottom: "30px"
              }}
            >
              Select your role and continue
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "25px"
              }}
            >

              <button
                onClick={() => setRole("PRINCIPAL")}
                style={{
                  ...roleButton,
                  background:
                    role === "PRINCIPAL"
                      ? "#4F8A92"
                      : "#f1f1f1",
                  color:
                    role === "PRINCIPAL"
                      ? "white"
                      : "#333"
                }}
              >
                🎓 Principal
              </button>

              <button
                onClick={() => setRole("HOD")}
                style={{
                  ...roleButton,
                  background:
                    role === "HOD"
                      ? "#4F8A92"
                      : "#f1f1f1",
                  color:
                    role === "HOD"
                      ? "white"
                      : "#333"
                }}
              >
                👩‍💼 HOD
              </button>

              <button
                onClick={() => setRole("faculty")}
                style={{
                  ...roleButton,
                  background:
                    role === "faculty"
                      ? "#4F8A92"
                      : "#f1f1f1",
                  color:
                    role === "faculty"
                      ? "white"
                      : "#333"
                }}
              >
                👨‍🏫 Faculty
              </button>

            </div>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                ...inputStyle,
                marginTop: "15px"
              }}
            />

            <button
              onClick={handleLogin}
              style={{
                width: "100%",
                marginTop: "20px",
                padding: "14px",
                border: "none",
                borderRadius: "10px",
                background: "#4F8A92",
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Login
            </button>

            <button
              onClick={() => navigate('/register')}
              style={{
                width: "100%",
                marginTop: "12px",
                padding: "14px",
                border: "none",
                borderRadius: "10px",
                background: "#3A3A3A",
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Register New Faculty
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

const roleButton = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600"
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box"
};

export default Login;