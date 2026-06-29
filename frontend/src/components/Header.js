import React from "react";
import logo from "../assets/rvce-logo.png";

function Header() {
  return (
    <div className="navbar">
      <img src={logo} alt="RVCE" style={{ height: "35px" }} />
      <h4 style={{ margin: 0 }}>RV College of Engineering</h4>
    </div>
  );
}

export default Header;