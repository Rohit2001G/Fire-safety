import React from "react";
import "../Componants/Verify_Certificate.css";
import { Link } from "react-router-dom";
import Navbar from "../Componants/Navbar";
import Search from "../Assets/search.svg";

function Verify_Certificate() {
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
            <li> All fire safety certificates can be verified online using this portal</li>
            <li> Certificates are valid for one (1) year from date of issue</li>
            <li> Property owners must renew certification annually</li>
            <li> Operating without a valid certificate is a violation of fire safety regulations</li>
            <li> If you suspect a fraudulent certificate, report to Federal Fire Service immediately</li>
          </ul>

        </div>
      </div>
    </>
  );
}
export default Verify_Certificate;
