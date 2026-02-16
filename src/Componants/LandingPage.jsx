import React from "react";
import { Link } from "react-router-dom";
import "../Componants/LandingPage.css";
import "./Login1";
import phone from "../Assets/phone.png";
import mail from "../Assets/mail.png";
import Mainlogo from "../Assets/mainlogo.svg";
import logo1 from "../Assets/logo1.svg";
import logo2 from "../Assets/logo2.png";
import logo3 from "../Assets/logo3.png";
import logo4 from "../Assets/logo4.png";
import logo5 from "../Assets/logo5.png";
import logo6 from "../Assets/logo6.png";
import logo7 from "../Assets/logo7.png";
import fire from "../Assets/fire.png";

function Landing_page() {
  return (
    <>
      <div className="uper-nav d-flex">
        <div className="uper-nav-container">
          <ul className="uper-nav-ul ms-5">
            <li>
              <img src={phone} alt="" className="p-0 m-0" />
            </li>
            <li>
              <p className="mt-2"> +234 9 461 6898 </p>
            </li>
            <li>
              <img src={mail} alt="" className="ms-2 p-0" />
            </li>
            <li>
              <p className="mt-2">info@interior.gov.ng</p>
            </li>
          </ul>
        </div>
        <div className="help-contact-container">
          <div>
            <a href="/">Help</a>
          </div>
          <div className="ms-5">
            <a href="/">Contact</a>
          </div>
        </div>
      </div>
      <div className="nav shadow">
        <img src={Mainlogo} className="mainlogo" alt="" />
        <div className="nav-text">
          <p className="fs-3 m-0 p-0"> Federal Ministry of Interior</p>
          <p className="fs-5 m-0 p-0 text-success">
            Federal Fire Service, Nigeria
          </p>
          <p className="fs-5 m-0 p-0">
            National Fire Safety Digital Compliance Platform
          </p>
        </div>
        <form action="" className="btn-property-official">
          <Link to="/Login1" className="Property-Owner-link">
            <button type="button" class="Property-Owner btn btn-lg">
              Property Owner Login
            </button>
          </Link>
          <Link to="/" className="Property-Owner-link">
            <button type="button" class="Official-Login btn btn-lg">
              Official Login
            </button>
          </Link>
        </form>
      </div>

      <div className="Securing-container d-flex">
        <div className="Securing-col1">
          <div className="government d-flex">
            <p className="mt-1">
              Government of the Federal Republic of Nigeria
            </p>
          </div>
          <p className="fs-1 mt-3">
            Securing Nigeria’s Future Through Fire Safety Excellence
          </p>
          <p>
            A revolutionary digital Platform trasforming fire safety compliance
            across Nigeria. Register your property, obtain certification, and
            protect lives through standardized fire safety measures.
          </p>
          <form action="">
            <Link to="/Login1" className="Register-Property-link">
              <button type="button" class="register-pro btn btn-primary btn-lg">
                Register Your Property
              </button>
            </Link>
            <button type="button" class="verify-cer btn btn-primary btn-lg">
              Verify Certificate
            </button>
          </form>
        </div>
        <div className="Securing-col2 shadow-lg">
          <img src={fire} alt="" className="fireimage" />
        </div>
      </div>
      <div className="revenue-contener shadow-lg">
        <div>
          <p className="text1">N2.4B</p>
          <p>Revenue Generated (2024)</p>
        </div>
        <div>
          <p className="text2">71.6%</p>
          <p>National Compliance Rate</p>
        </div>
        <div>
          <p className="text3">98.5%</p>
          <p>Payment Success Rate</p>
        </div>
        <div>
          <p className="text4">24hrs</p>
          <p>Average Processing Time</p>
        </div>
      </div>
      <div className="about-platform-contener">
        <div className="text-div">
          <p className="fs-1 mt-5">About the Platform</p>

          <p>
            A Public-Private Partnership between the Federal Fire Service
            Nigeria and HF Fire LLC, implementing a unified national digital
            system for fire safety compliance, inspection, and certification
          </p>
        </div>
        <div className="row row-container mt-5">
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo1} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Government Regulated</p>
            <p>
              Official certification by Federal Fire Service with full legal
              backing and enforcement authority
            </p>
          </div>
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo2} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Centralized Database</p>
            <p>
              National repository of all fire safety records with real- time
              tracking and verification
            </p>
          </div>
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo3} alt="" className="m-0" />
            <p className="fw-bold mt-2">Revenue Transparency</p>
            <p>
              Automated 60/40 revenue split with complete accountability and
              reconciliation
            </p>
          </div>
        </div>
      </div>
      <div className="platform-container shadow">
        <p className="Platform-text fs-1">Platform Features</p>
        <p>Comprehensive fire safety management tools</p>
        <div className="row row-container mt-5">
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo2} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Property Registration</p>
            <p>
              Easy online registration with automated compliance checklists
              based on property type, size, and risk level
            </p>
          </div>
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo4} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Digital Certification</p>
            <p>
              QR-coded E-Badge certificates with instant public verification and
              annual renewal tracking
            </p>
          </div>
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo5} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Physical Inspections</p>
            <p>
              Professional inspectors following NFPA and British Standards with
              detailed compliance reports
            </p>
          </div>
        </div>
        <div className="row row-container mt-5">
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo1} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Automated Enforcement</p>
            <p>
              Digital penalty system, violation tracking, and re- inspection
              workflows for non-compliance
            </p>
          </div>
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo6} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Emergency Response</p>
            <p>
              Fire Emergency Calling Module with automatic alerts and real-time
              incident reporting
            </p>
          </div>
          <div className="col-4 cols-about-platform shadow-lg">
            <img src={logo7} alt="" className="mt-4" />
            <p className="fw-bold mt-4">Revenue Tracking</p>
            <p>
              Remita payment gateway with automated splitting and comprehensive
              financial reporting
            </p>
          </div>
        </div>
      </div>

      <div className="certification-container">
        <p className="fs-1 pt-5">Certification Process</p>
        <p className="fs-5">5 simple steps to fire safety compliance</p>
        <div className="circle-strict">
          <div className="circle d-flex justify-content-center align-items-center">
            <p className="text-dark fs-2 pt-2">1</p>
          </div>
          <div className="strict"></div>
          <div className="circle d-flex justify-content-center align-items-center">
            <p className="text-dark fs-2 pt-2">2</p>
          </div>
          <div className="strict"></div>
          <div className="circle d-flex justify-content-center align-items-center">
            <p className="text-dark fs-2 pt-2">3</p>
          </div>
          <div className="strict"></div>
          <div className="circle d-flex justify-content-center align-items-center">
            <p className="text-dark fs-2 pt-2">4</p>
          </div>
          <div className="strict"></div>
          <div className="circle d-flex justify-content-center align-items-center">
            <p className="text-dark fs-2 pt-2">5</p>
          </div>
        </div>
        <div className="text-container-register">
          <div className="ps-4">
            <p className="text-register">Register</p>
            <p className="text1-1">Submit property details online</p>
          </div>
          <div>
            <p className="text-register">Self-Assess</p>
            <p className="text1-1">Complete compliance checklist</p>
          </div>
          <div className="pe-4">
            <p className="text-register">Inspection</p>
            <p className="text1-1">Professional on-site verification</p>
          </div>
          <div className="pe-4">
            <p className="text-register">Payment</p>
            <p className="text1-1">Secure Remita payment </p>
          </div>
          <div className="pe-5">
            <p className="text-register">Certificate</p>
            <p className="text1-1">Download digital E-Badge</p>
          </div>
        </div>
      </div>
      <div className="partnership-container">
        <p className="partnership-text">Partnership & Technical Support</p>
        <div className="d-flex justify-content-evenly mt-5">
          <div className="Federal-Fire shadow">
            <p>Federal Fire Service</p>
          </div>
          <div className="Federal-Fire shadow">
            <p>Ministry of Interior</p>
          </div>
          <div className="Federal-Fire shadow">
            <p>HF Fire LLC</p>
          </div>
          <div className="Federal-Fire shadow">
            <p>Remita</p>
          </div>
        </div>
      </div>
      <div className="navbar-mainpage-container">
        <div className="elements-container">
          <div className="federalfire1">
            <p className="fs-5 fw-bold">Federal Fire Service</p>
            <p className="federalfire-text">
              Committed to protecting lives and property through professional
              fire safety services and enforcement nationwide.
            </p>
          </div>
          <div className="federalfire2">
            <p className="fs-5 fw-bold">Quick Link</p>
            <ul className="QuickLink-text">
              <li>
                {" "}
                <a href="/">Property Registration </a>
              </li>
              <li>
                {" "}
                <a href="/">Verify Certification </a>
              </li>
              <li>
                {" "}
                <a href="/">Inspection Standards </a>
              </li>
              <li>
                {" "}
                <Link to='/Faqs'>FAQs </Link>
              </li>
            </ul>
          </div>
          <div className="federalfire3">
            <p className="fs-5 fw-bold">Contact Us</p>
            <ul className="QuickLink-text">
              <li> Federal Fire Service Headquarters, Abuja, Nigeria</li>
              <li> +23494616898</li>
              <li> info@federalfire.gov.ng</li>
            </ul>
            <p className="QuickLink-text p-0 m-0">
              @ 2024 Federal Ministry of Interior , Nigeria. All rights
              reserved. Privacy PolicyTerms of ServiceAccessibility{" "}
            </p>
          </div>
        </div>
        <hr className="horizontalrural" />
        <div className="d-flex justify-content-between">
          <div className="copyright-text">
            © 2024 Federal Ministry of Interior, Nigeria. All rights reserved
          </div>
          <div className="copyright-text1">
            {" "}
            <a href="/">PrivacyPolicy Terms of Service Accessibility</a>
          </div>
        </div>
      </div>
    </>
  );
}
export default Landing_page;
