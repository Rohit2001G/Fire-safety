import React from "react";
import "../Componants/Register_property.css";
import Navbar from "../Componants/Navbar";
import { Link } from "react-router-dom";

function Register_property() {
  return (
    <>
      <Navbar />
      <div className="property-details-container">
        <p>Register New Property</p>
        <div className="processofregistration">
          <div className="process-cercle1">1</div>
          <div className="process-squre"></div>
          <div className="process-cercle">2</div>
          <div className="process-squre"></div>
          <div className="process-cercle">3</div>
          <div className="process-squre"></div>
          <div className="process-cercle">4</div>
        </div>
        <div className="d-flex justify-content-between px-5 m-0">
          <p className="mt-3">Property Details </p>
          <p className="mt-3">Upload Documents </p>
          <p className="mt-3">Compliance Checklist </p>
          <p className="pe-5 mt-3"> Review & Submit </p>
        </div>
        <div className="form-container">
          <form action="">
            <div className="d-flex justify-content-evenly">
              <div>
                <label className="">Property Name</label>
                <br />
                <input
                  type="text"
                  className="input-property mt-2"
                  placeholder="     e.g, Grand Plaza Hotel"
                />
              </div>
              <div>
                <label className="">Property Type</label>
                <br />
                <select
                  className="input-property mt-2"
                  aria-label="Default select example"
                >
                  <option className="ps-4" selected>
                    Select type
                  </option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>
            </div>
            <label className="Property-Address-lable">Property Address *</label>
            <br />
            <input
              type="text"
              className="input-property-address mt-2"
              placeholder="     Full Street Address "
            />
            <div className="d-flex justify-content-evenly mt-3">
              <div>
                <label className="">State *</label>
                <br />
                <select
                  className="input-property mt-2"
                  aria-label="Default select example"
                >
                  <option className="ps-4" selected>
                    Select State
                  </option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>
              <div>
                <label className="">LGA *</label>
                <br />
                <input
                  type="text"
                  className="input-property mt-2"
                  placeholder="     Local Government Area"
                />
              </div>
            </div>
            <div className="d-flex justify-content-evenly mt-3">
              <div>
                <label className="">Number of Floors *</label>
                <br />
                <input
                  type="text"
                  className="input-property mt-2"
                  placeholder="     e.g,.5"
                />
              </div>
              <div>
                <label className="">Maximum Occupancy Load *</label>
                <br />
                <input
                  type="text"
                  className="input-property mt-2"
                  placeholder="     e.g,.500"
                />
              </div>
            </div>
            <hr className="horizontal-rural3" />
            <p className="mt-4">Owner Information</p>
            <div className="d-flex justify-content-evenly mt-5">
              <div>
                <label className="">Owner Name *</label>
                <br />
                <input type="text" className="input-owner mt-2" />
              </div>
              <div>
                <label className="">Phone Number *</label>
                <br />
                <input type="number" className="input-owner mt-2" />
              </div>
              <div>
                <label className="">Email *</label>
                <br />
                <input type="email" className="input-owner mt-2" />
              </div>
            </div>
            <Link to="/Register_property2">
            <button type="button" class="btn-upload-document btn btn-success">Next: Upload Documents</button>
            </Link>
          </form>
        </div>
      </div>
    </>
  );
}
export default Register_property;
