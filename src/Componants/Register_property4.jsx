import React from "react";
import "../Componants/Register_property4.css";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Register_property4() {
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
          <div className="process-cercle1">3</div>
          <div className="process-squre"></div>
          <div className="process-cercle1">4</div>
        </div>
        <div className="d-flex justify-content-between px-5 m-0">
          <p className="mt-3">Property Details </p>
          <p className="mt-3">Upload Documents </p>
          <p className="mt-3">Compliance Checklist </p>
          <p className="pe-5 mt-3"> Review & Submit </p>
        </div>
        <div className="Registration-Summary-container">
          <p className="text-success">Registration Summary</p>
          <div className="d-flex justify-content-between pe-5">
            <p>
              Property: <br />
              Not provided
            </p>
            <p className="me-5 pe-5">
              Property: <br />
              Not provided
            </p>
          </div>
          <div className="d-flex justify-content-between pe-5">
            <p>
              Property: <br />
              Not provided
            </p>
            <p className="me-5 pe-5">
              Property: <br />
              Not provided
            </p>
          </div>
        </div>
        <div className="next-steps-container">
          <p>Next Steps</p>
          <ol>
            <li>Your application will be reviewed by Federal Fire Service</li>
            <li>Inspection team will be assigned based on property risk level</li>
            <li>You will receive inspection schedule notification</li>
            <li>Payment for inspection will be calculated automatically</li>
            <li>Physical inspection will verify all declared systems</li>
            <li>Upon compliance, digital E-Badge will be issued</li>
          </ol>
          </div>
          <div className="Estimated-Fees-container">
          <p className="Estimated-Fees-p">Estimated Fees</p>
          <div className="d-flex justify-content-between">
            <p>Registration Fee: </p>
            <p className="me-5"> ₦50,000</p>
          </div>
          <div className="d-flex justify-content-between">
            <p className="mt-0 ms-5">Inspection Fee (Tier 2): </p>
            <p className="me-5 mt-5">  z  ₦150,000</p>
          </div>
          <hr className="horizontalrural3" />
          <div className="d-flex justify-content-between">
            <p>Total:     </p>
            <p className="me-5 fs-5">   ₦200,000</p>
          </div>
          </div>
          <div className="declare-container">
              <input type="checkbox" className="declare-checkbox" />{" "}
          <label htmlFor="" className="label-declare-checkbox">
           I declare that all information provided is accurate and I understand that false declarations will result in penalties
          </label>
          </div>

        <div className="button-container">
          <Link to="/Register_property3">
            <button
              type="button"
              class="both-button-back btn btn-primary btn-lg"
            >
              Back
            </button>
          </Link>
          <Link to="/Register_property5">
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

export default Register_property4;
