import React from "react";
import { Link } from 'react-router-dom';
import Navbar from "./Navbar";
import "../Componants/Register_property5.css";
import arrow from "../Assets/iconsax-arrow-right-01.png";
import application from "../Assets/application-logo.png";
import pay from "../Assets/payment-logo.png";
import secure from "../Assets/secure-logo.png";

function Register_property5() {
  return (
    <>
      <Navbar />
      <div className="container-property5">
        <Link to="/Register_property">
        <p className="link-p fs-5">
        <img src={arrow} alt="" />{" "}
        
         Back to Registration</p>
        </Link>
        <div className="compleate-payment">
          <p className="compleate-payment-text">Complete Your Payment</p>
          <p className="fs-5">Secure payment gateway powered by Remita</p>
        </div>
        <div className="d-flex justify-content-between">
          <div className="body-left shadow-lg">
            <p className="fs-4 ps-5 pt-4">Application Summary</p>
            <div className="application-id-container">
              <div>
                <img src={application} alt="" />
              </div>
              <p className="ms-3">
                Application ID <br /> <span>APP-2024-NEW</span>
              </p>
            </div>
            <div className="property-type-container">
              <p className="">
                Property Type
                <br /> <span>Hotel - 12 Floors - 800 Occupancy </span>
              </p>
            </div>
          </div>
          <div className="body-right shadow-lg">
            <p className="body-right-p">Order Summary</p>
            <div className="d-flex justify-content-between">
              <p>Registration Fee </p>
              <p className="me-2 fw-bold"> :₦50,000</p>
            </div>
            <div className="d-flex justify-content-between">
              <p className="mt-0">Inspection Fee (Tier 2): </p>
              <p className="me-2 fw-bold"> z ₦150,000</p>
            </div>
            <hr className="horizontalrural4" />
            <div className="d-flex justify-content-between mt-2">
              <p className="fw-bold">Total Amount: </p>
              <p className="me-2 fs-5 fw-bold"> ₦200,000</p>
            </div>
            <div className="revenue-split">
              <p className="ps-2 mt-3">Revenue Split</p>
              <div className="d-flex justify-content-between m-0">
                <p className="mt-2 ps-2">Government (60%): </p>
                <p className="pe-2 mt-0"> ₦120,000</p>
              </div>
              <div className="d-flex justify-content-between m-0">
                <p className="m-0 ps-2">HF Fire (40%): </p>
                <p className="me-2 mt-0"> ₦80,000</p>
              </div>
            </div>
            <button type="button" class="btn-pay btn btn-success fw-bold">
              <img src={pay} alt="" /> Pay ₦200,000
            </button>
            <div className="Secure-Payment-text">
              <img src={secure} alt="" className="me-2" />
              Secure Payment
            </div>
          </div>
        </div>
        <div className="body-left2 shadow-lg">
          <p className="ps-3">Select Payment Method</p>
          <div className="Payment-Gateway-cards">
            <div>
              <span className="fw-bold">Remita Payment Gateway </span>
              <span className="Recommended-text">Recommended</span> <br />
              Secure government payment platform
            </div>
            <div className="circle-payment"></div>
          </div>
          <div className="Payment-Gateway-cards2">
            <div>
              <span className="fw-bold">Card Payment </span>
              <br />
              Pay with Debit/Credit Card
            </div>
            <div className="circle-payment2"></div>
          </div>
          <div className="Payment-Gateway-cards2">
            <div>
              <span className="fw-bold">Bank Transfer </span>
              <br />
              Direct bank transfer
            </div>
            <div className="circle-payment2"></div>
          </div>
        </div>
        <div className="body-left2 shadow-lg">
          <p className="ps-3 fw-bold">Remita Payment Details</p>
          <div className="Remita-Payment-cards">
            You will be redirected to Remita's secure payment gateway. Payment
            will be automatically split: 60% to Federal Government, 40% to HF
            Fire LLC.
          </div>
          <label htmlFor="" className="mt-4 ms-4">Email Address</label>
          <br />
          <input type="email" className="email-inpur-property5" />
          <br />
          <label htmlFor="" className="mt-4 ms-4">Phone Number</label>
          <br />
          <input type="number" className="email-inpur-property5" />
        </div>
      </div>
    </>
  );
}

export default Register_property5;
