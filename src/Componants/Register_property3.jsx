import React from "react";
import { Link } from "react-router-dom";
import "../Componants/Register_property3.css";
import Navbar from "../Componants/Navbar";

function Register_property3() {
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
          <div className="process-cercle">4</div>
        </div>
        <div className="d-flex justify-content-between px-5 m-0">
          <p className="mt-3">Property Details </p>
          <p className="mt-3">Upload Documents </p>
          <p className="mt-3">Compliance Checklist </p>
          <p className="pe-5 mt-3"> Review & Submit </p>
        </div>
        <div className="please-check-container">
          Please check all fire safety systems currently installed in your
          property. Items marked as installed will be verified during physical
          inspection.
        </div>
        <div className="fire-cards-div">
          <p>Fire Detection & Alarm Systems</p>
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire alarm control panel
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire alarm control panel
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire alarm control panel
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire alarm control panel
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire alarm control panel
          </label>
        </div>
         <div className="fire-cards-div">
          <p>Fire Suppression Systems</p>
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Sprinkler system
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire hydrant system
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire extinguishers
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Gas suppression system
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Foam suppression system
          </label>
        </div>
         <div className="fire-cards-div">
          <p>Emergency Evacuation Systems</p>
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Emergency exit signs
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Emergency lighting
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Evacuation route markings
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Assembly point signage
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
           Fire evacuation plan displayed
          </label>
        </div>
         <div className="fire-cards-div">
          <p>Fire Safety Infrastructure</p>
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire-rated doors
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire compartmentalization
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Emergency power backup
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Water storage tank for fire fighting
          </label>
          <br />
          <input type="checkbox" className="fire-checkbox" />{" "}
          <label htmlFor="" className="label-fire-checkbox">
            Fire pump room
          </label>
        </div>

        <div className="button-container">
          <Link to="/Register_property2">
            <button
              type="button"
              class="both-button-back btn btn-primary btn-lg"
            >
              Back
            </button>
          </Link>
          <Link to="/Register_property4">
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
export default Register_property3;
