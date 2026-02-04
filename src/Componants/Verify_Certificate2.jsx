import React from "react";
import "../Componants/Verify_Certificate2.css";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Search from "../Assets/search.svg";
import Approved from "../Assets/approved.svg";

function Verify_Certificate2() {
  return (
    <>
      <Navbar />
      <div className="verify-certificate-main">
        <div className="verify-certificate-mid">
          <p className="fw-bold">Verify Fire Safety Certificate</p>
          <p>
            Verify the authenticity of any fire safety certificate issued by the
            Federal Fire Service. Enter the certificate ID or scan the QR code
            on the certificate.
          </p>
          <Link to="/Verify_Certificate2">
            <button type="button" class="btn-Search-Certificate btn">
              {" "}
              <img src={Search} className="me-2" alt="" />
              Search by Certificate ID{" "}
            </button>
          </Link>
          <Link to="/Verify_Certificate3">

          <button type="button" class="btn-Scan-QR btn">
            Scan QR Code
          </button>
          </Link>
          <label htmlFor="" className="mt-4 fs-5">
            Certificate ID or Property Name
          </label>
          <input
            type="text"
            className="Certificate-id-input"
            placeholder="      e.g., CERT-2024-001234 or Property Name"
          />
          <button type="button" class="btn-verify btn">
            Verify
          </button>
        </div>
        <div className="Important-Notice-container">
          Important Notice
          <ul>
            <li>
              {" "}
              All fire safety certificates can be verified online using this
              portal
            </li>
            <li> Certificates are valid for one (1) year from date of issue</li>
            <li> Property owners must renew certification annually</li>
            <li>
              {" "}
              Operating without a valid certificate is a violation of fire
              safety regulations
            </li>
            <li>
              {" "}
              If you suspect a fraudulent certificate, report to Federal Fire
              Service immediately
            </li>
          </ul>
        </div>
        <div className="Certificate-Verified-container">
          <p className="first-text">
            {" "}
            <img src={Approved} className="me-2" alt="" />
            Certificate Verified
            <br />
            <span>This is a valid fire safety certificate</span>
          </p>
          <div className="certificate-details">
            Certificate Details
            <div className="inner-div">
              <div className="d-flex justify-content-between pt-2">
                <p>
                  Property Name <br />
                  Plaza Hotel Lagos
                </p>
                <p>
                  Certificate ID <br />
                  CERT-2024-001234
                </p>
              </div>
              <div className="d-flex justify-content-between pt-5">
                <p>
                  Issue Date <br />
                  December 1, 2024
                </p>
                <p>
                  Expiry Date <br />
                  December 15, 2025
                </p>
              </div>
            </div>
          </div>
          <div className="certificate-details1">
            <div>
              <div className="d-flex pt-2">
                <p>
                  <span>Property Information</span>
                </p>
                <p className="right-text">
                  <span>Inspection Details</span>
                </p>
              </div>
              <div className="d-flex mt-2">
                <p>
                  Type: <span>Hotel</span>{" "}
                </p>
                <p className="right-text1">
                  Inspector: <span>Inspector A. Okafor</span>{" "}
                </p>
              </div>
              <div className="d-flex">
                <p>
                  Location: <span>Victoria Island, Lagos State</span> 
                </p>
                <p className="right-text2">
                  Inspection Date: <span> November 28, 2024</span>
                </p>
              </div>
              <div className="d-flex">
                <p>
                  Floors: <span> 12e</span>
                </p>
                <p className="right-text3">
                  Compliance Level:<span>100%</span> 
                </p>
              </div>
              <div className="d-flex">
                <p>
                  Occupancy Load: <span>800 persons</span> 
                </p>
                <p className="right-text4">
                  Next Renewal: <span>November 2025</span> 
                </p>
              </div>
            </div>
          </div>
          <div className="certificate-details3">
            <div>
              <div className="d-flex pt-2">Certified Fire Safety Systems</div>
              <div className="d-flex mt-4">
                <p>Fire Alarm System</p>
                <p className="right-text5">Sprinkler System</p>
              </div>
              <div className="d-flex">
                <p>Fire Hydrant System </p>
                <p className="right-text6">
                  Emergency Lighting
                </p>
              </div>
              <div className="d-flex">
                <p>
                  Fire Extinguishers
                </p>
                <p className="right-text7">
                  Emergency Exit Signs
                </p>
              </div>
            </div>
          </div>
          <Link to="/Verify_Certificate2">
            <button type="button" class="btn-download-Certificate btn">
              Download Certificate
            </button>
          </Link>
          <Link to="/Verify_Certificate2">
            <button type="button" class="btn-pdf-report btn">
              (PDF)View Full Report
            </button>
          </Link>
        </div>
        <div className="Important-Notice-container">
          Important Notice
          <ul>
            <li>
              {" "}
              All fire safety certificates can be verified online using this
              portal
            </li>
            <li> Certificates are valid for one (1) year from date of issue</li>
            <li> Property owners must renew certification annually</li>
            <li>
              {" "}
              Operating without a valid certificate is a violation of fire
              safety regulations
            </li>
            <li>
              {" "}
              If you suspect a fraudulent certificate, report to Federal Fire
              Service immediately
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
export default Verify_Certificate2;
