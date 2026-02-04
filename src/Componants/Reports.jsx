import React from "react";
import "../Componants/Reports.css";
import Navbar from "../Componants/Navbar";
import Report from "../Assets/report.svg";
import PayLogo from "../Assets/payment.svg";
import pielogo from "../Assets/pie.svg";
import upkey from "../Assets/up-key.svg";
import downkey from "../Assets/down-key.svg";

function Reports() {
  return (
    <>
      <Navbar />
      <div className="reports-main-container">
        <div className="cards-container-report">
          <div className="card1-report">
            <img src={Report} alt="" className="ms-3" />
            <p className="mt-3">Certificates Report</p>
            <p className="m-0">All your fire safety certificate</p>
            <div className="d-flex justify-content-between mt-2">
              <div className="fs-5">3</div>
              <div>
                <img src={upkey} alt="" />
              </div>
            </div>
          </div>
          <div className="card1-report">
            <img src={PayLogo} alt="" className="ms-3" />
            <p className="mt-3">Payment History</p>
            <p className="m-0">All payments and transactions</p>
            <div className="d-flex justify-content-between mt-2">
              <div className="fs-5">5</div>
              <div>
                <img src={upkey} alt="" />
              </div>
            </div>
          </div>
          <div className="card1-report">
            <img src={pielogo} alt="" className="ms-3" />
            <p className="mt-3">Compliance History</p>
            <p className="m-0">Inspection and compliance records</p>
            <div className="d-flex justify-content-between mt-2">
              <div className="fs-5">7</div>
              <div>
                <img src={upkey} alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="customer-report">
          Generate Custom Report
          <p className="mt-4 mb-2">
            Report Type <span>Date Range</span>
          </p>
          <select name="options" id="options">
            <option value="Report Type">Report Type</option>
          </select>
          <select name="options" id="options">
            <option value="Report Type">Date Type</option>
          </select>
          <div className="d-flex">
            <button type="button" class="btn-Download-pdf btn">
              Download PDF
            </button>
            <button type="button" class="btn-Download-Excel btn">
              Download Excel
            </button>
          </div>
        </div>
        <div className="my-certificats-report">
          My Certificates
          <div className="my-certificats-details">
            <div> Certificate ID</div>
            <div className="ms-3">Property</div>
            <div className="ms-3">Issue Date</div>
            <div>Expiry Date</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          <div className="my-certificats-details1">
            <div> CERT-2024-001234</div>
            <div>Plaza Hotel Lagos</div>
            <div className="ms-1 ps-0">Dec 1, 2024</div>
            <div className="ms-2">Dec 15, 2025</div>
            <div className="me-2">
              <div className="active1">Active</div>
            </div>
            <div className="me-3">
              <img src={downkey} alt="" />
            </div>
          </div>
          <hr />
          <div className="my-certificats-details1">
            <div> CERT-2024-001567</div>
            <div className="ms-2">Meridian Shopping Mall</div>
            <div className="me-3">Nov 25, 2024</div>
            <div className="me-4">Jan 20, 2026</div>
            <div className="me-4">
              <div className="active1">Active</div>
            </div>
            <div className="me-3">
              <img src={downkey} alt="" />
            </div>
          </div>
          <hr />
          <div className="my-certificats-details1">
            <div> CERT-2023-005432</div>
            <div>Plaza Hotel Lagos</div>
            <div className="ms-1 ps-0">Dec 10, 2023</div>
            <div className="ms-2">Dec 10, 2024</div>
            <div className="me-2">
              <div className="Expired">Expired</div>
            </div>
            <div className="me-3">
              <img src={downkey} alt="" />
            </div>
          </div>
        </div>
        <div className="my-certificats-report">
          Payment History
          <div className="my-certificats-details">
            <div> Transaction ID</div>
            <div className="ms-3">Property</div>
            <div className="ms-3">Type</div>
            <div>Amount</div>
            <div>Date</div>
            <div className="me-4">Status</div>
          </div>
          <div className="my-certificats-details1">
            <div> TXN-2024-789012</div>
            <div className="ms-4">Plaza Hotel Lagos</div>
            <div className="ms-1 ps-0">New Certification</div>
            <div className="ms-2">₦200,000</div>
            <div className="me-3">Nov 15, 2024</div>
            <div className="">
              <div className="active1">Completed</div>
            </div>
          </div>
          <hr />
          <div className="my-certificats-details1">
            <div> TXN-2024-789345</div>
            <div className="ms-4">Meridian Shopping Mall</div>
            <div className="me-3">Renewal</div>
            <div className="">₦150,000</div>
            <div className="me-3">
              Oct 20, 2024
            </div>
            <div className="">
              <div className="active1">Completed</div>
            </div>
            
          </div>
          <hr />
          <div className="my-certificats-details1">
            <div> TXN-2024-789678</div>
            <div className="ms-4">Tech Park Office</div>
            <div className="ms-1 ps-0">New Certification</div>
            <div className="ms-2">₦180,000</div>
             <div className="me-3">
              Nov 28, 2024
            </div>
            <div className="">
              <div className="Pending">Pending</div>
            </div>
           
          </div>
        </div>
      </div>
    </>
  );
}
export default Reports;
