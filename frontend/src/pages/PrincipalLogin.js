import React, { useState } from 'react';
import axios from 'axios';

function PrincipalLogin({ setUser }) {

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');

  const handleLogin = async () => {

    try {

      const res = await axios.post(
        'https://faculty-work-diary-manageement-system.onrender.com/api/auth/login',
        {
          email,
          password,
          role:'PRINCIPAL'
        }
      );

      setUser(res.data);

    }

    catch(err){

      alert(
        err.response?.data ||
        "Login Failed"
      );

    }

  };

  return(

    <div style={{
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      height:'100vh'
    }}>

      <div style={{
        width:'350px',
        padding:'30px',
        background:'white',
        borderRadius:'10px'
      }}>

        <h2>Principal Login</h2>

        <input
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>

    </div>

  );

}

export default PrincipalLogin;