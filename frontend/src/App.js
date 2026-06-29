import React, { useState } from 'react';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Login from './components/Login';
import Dashboard from './components/Dashboard';
import HODDashboard from './pages/HODDashboard';
import PrincipalDashboard from './pages/PrincipalDashboard';

import Profile from './pages/Profile';
import FacultyLeave from './pages/FacultyLeave';
import WorkDoneStatement from './pages/WorkDoneStatement';

import Register from './components/Register';

import PrincipalLogin from './pages/PrincipalLogin';

function App() {

  const [user, setUser] = useState(null);

  const [principalUser, setPrincipalUser] =
    useState(null);

  return (

    <BrowserRouter>

      <Routes>

        {/* REGISTER */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* LOGIN / HOME */}

        <Route
          path="/"
          element={
            user ? (

              user.role === "PRINCIPAL"

                ? (
                    <PrincipalDashboard
                      user={user}
                    />
                  )

                : user.role === "HOD"

                ? (
                    <HODDashboard
                      user={user}
                    />
                  )

                : (
                    <Dashboard
                      user={user}
                    />
                  )

            ) : (

              <Login
                setUser={setUser}
              />

            )
          }
        />

        {/* PROFILE */}

        <Route
          path="/profile"
          element={
            <Profile user={user} />
          }
        />

        {/* FACULTY LEAVE */}

        <Route
          path="/leaveapply"
          element={
            <FacultyLeave user={user} />
          }
        />

        {/* WORK DONE STATEMENT */}

        <Route
          path="/workdone"
          element={
            <WorkDoneStatement
              user={user}
            />
          }
        />

        {/* SEPARATE PRINCIPAL LOGIN */}

        <Route
          path="/principal-login"
          element={
            principalUser

              ? (
                  <PrincipalDashboard
                    user={principalUser}
                  />
                )

              : (
                  <PrincipalLogin
                    setUser={setPrincipalUser}
                  />
                )
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;