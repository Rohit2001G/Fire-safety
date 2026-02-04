import React from "react";
import { Link } from 'react-router-dom';
import Navbar from "../Componants/Navbar";
import "../Componants/Register_property2.css";
import download from "../Assets/download.png";

function Register_property2() {
  return (
    <>
      <Navbar />

      <div className="property-details-container">
        <p>Register New Property</p>
        <div className="processofregistration">
          <div className="process-cercle1">1</div>
          <div className="process-squre"></div>
          <div className="process-cercle1">2</div>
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
        <div className="documents-upload">
          <p className="m-0 pt-3 ps-4">
            {" "}
            Building Approval Document <br />
            Upload your building approval or permit
          </p>
          <div className="document-uplod-inner">
            <div>
              <img src={download} alt="Click to upload" className="pt-3" />
              <input type="file" name="" id="fileInput" style={{display:"none"}} />
            
            </div>
            <p className="document-uplod-inner-text">
              Click to upload or drag and drop <br />
              <span> PDF, JPG, PNG (Max 5MB)</span>
            </p>
          </div>
        </div>
        <div className="documents-upload">
          <p className="m-0 pt-3 ps-4">
            {" "}
            Certificate of Occupancy
            <br />
            Upload Certificate of Occupancy (C of O)
          </p>
          <div className="document-uplod-inner">
            <div>
              <img src={download} alt="" className="pt-3" />
            </div>
            <p className="document-uplod-inner-text">
              Click to upload or drag and drop <br />
              <span> PDF, JPG, PNG (Max 5MB)</span>
            </p>
          </div>
        </div>
        <div className="documents-upload">
          <p className="m-0 pt-3 ps-4">
            {" "}
            Fire System Installation Certificate <br />
            If fire systems are already installed (Optional)
          </p>
          <div className="document-uplod-inner">
            <div>
              <img src={download} alt="" className="pt-3" />
            </div>
            <p className="document-uplod-inner-text">
              Click to upload or drag and drop <br />
              <span> PDF, JPG, PNG (Max 5MB)</span>
            </p>
          </div>
        </div>
        <div className="documents-upload">
          <p className="m-0 pt-3 ps-4">
            {" "}
            Building Floor Plans <br />
            Upload architectural floor plans
          </p>
          <div className="document-uplod-inner">
            <div>
              <img src={download} alt="" className="pt-3" />
            </div>
            <p className="document-uplod-inner-text">
              Click to upload or drag and drop <br />
              <span> PDF, JPG, PNG (Max 5MB)</span>
            </p>
          </div>
        </div>
        <div className="button-container">
            <Link to='/Register_property'>
          <button type="button" class="both-button-back btn btn-primary btn-lg">
            Back
          </button>
          </Link>
          <Link to='/Register_property3'>
          <button
            type="button"
            class="both-button-Checklist btn btn-secondary btn-lg"
          >
            Next: Compliance Checklist
          </button>
          </Link>
        </div>
      </div>
    </>
  );
}
export default Register_property2;
