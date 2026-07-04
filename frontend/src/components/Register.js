import React, { useState } from 'react';

import axios from 'axios';

import { useNavigate } from 'react-router-dom';

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState('');

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [deptId, setDeptId] = useState('');



  const handleRegister = async () => {

    if (
      !name ||
      !email ||
      !password ||
      !deptId
    ) {

      alert("Please fill all fields");

      return;

    }

    try {

      await axios.post(

        'https://faculty-work-diary-manageement-system.onrender.com/api/auth/register',

        {
          name,
          email,
          password,
          dept_id: deptId
        }

      );

      alert(
        "Registration Successful"
      );

      navigate('/');

    }
    catch (err) {

      alert(

        err.response?.data?.message ||

        "Registration Failed"

      );

    }

  };


  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#eef2f5"
      }}
    >

      <div
        style={{
          width: "400px",
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.1)"
        }}
      >

        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px"
          }}
        >
          Faculty Registration
        </h2>

        <input
          className="form-control mb-3"
          placeholder="Faculty Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <select
          className="form-control mb-3"
          value={deptId}
          onChange={(e) =>
            setDeptId(e.target.value)
          }
        >

          <option value="">
            Select Department
          </option>

          <option value="1">
            MCA
          </option>

          <option value="2">
            CSE
          </option>

          <option value="3">
            ISE
          </option>

          <option value="4">
            ECE
          </option>

        </select>

        <button
          className="btn btn-success w-100"
          onClick={handleRegister}
        >
          Register
        </button>

        <button
          className="btn btn-secondary w-100 mt-2"
          onClick={() => navigate('/')}
        >
          Back To Login
        </button>

      </div>

    </div>

  );

}

export default Register;