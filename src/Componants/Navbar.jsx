import React from "react";
import { NavLink } from "react-router-dom";
import "../Componants/Navbar.css";
import logo1 from "../Assets/logo1.svg";
import bell from "../Assets/bell.png";
import logout from "../Assets/logout.png";

function Navbar() {
  return (
    <>
      <div className="nav-container">
        <div className="div-left">
          <img src={logo1} alt="" className="logomain-nav" />
          <div className="ms-3">
            <p className="text-uper m-0 p-0">Fire Safety Compliance Portal</p>
            <p className="text-lower m-0 p-0">
              Federal Ministry of Interior - Property Owner Dashboard
            </p>
          </div>
        </div>
        <div className="div-right">
            <img src={bell} alt="" />

          <NavLink to="/">
            <img src={logout} className="ms-4" alt="" />
            Logout
          </NavLink>
        </div>
      </div>
      <div className="uper-compo-container">
        <ul>
          <li>
            <NavLink to="/Dashbord" className="login1-otp">
              Dashboard
            </NavLink>{" "}
          </li>
          <li>
            <NavLink to="/Register_property" className="login1-otp">
              + Register Property{" "}
            </NavLink>{" "}
          </li>
          <li>
            <NavLink to="/Application" className="login1-otp">
              My Applications{" "}
            </NavLink>{" "}
          </li>
          <li>
            <NavLink to="/Verify_Certificate" className="login1-otp">
              {" "}
              Verify Certificate{" "}
            </NavLink>{" "}
          </li>
          <li>
            <NavLink to="/Reports" className="login1-otp">
              {" "}
              Reports{" "}
            </NavLink>{" "}
          </li>
          <li>
            <NavLink to="/Property_map" className="login1-otp">
              {" "}
              Property Map{" "}
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}
export default Navbar;
