import React from "react";
import "../Componants/Application.css";
import Navbar from "./Navbar";
import Approved from "../Assets/approved.svg";

function Application() {
  return (
    <>
      <Navbar />
      <div className="application-main-container">
        <div className="d-flex justify-content-between">
          <div className="fw-bold">My Applications</div>
          <div>
            <select className="application-select">
              <option selected>All Status</option>
              <option value="1">One</option>
              <option value="2">Two</option>
              <option value="3">Three</option>
            </select>
            <select className="application-select">
              <option selected>All Type</option>
              <option value="1">One</option>
              <option value="2">Two</option>
              <option value="3">Three</option>
            </select>
          </div>
        </div>
        <div className="applicatin-cards">
          <div className="d-flex">
            <p>Plaza Hotel Lagos</p>
            <div className="approved-div">
              <img src={Approved} alt="" />
              Approved
            </div>
          </div>
          <p>Application ID: APP-2024-001234</p>
          <div className="status-appliction">
            <div className="">
              Type:
              <br />
              New Certification
            </div>
            <div className="">
              Submitted
              <br />
              Nov 15, 2024
            </div>
            <div className="">
              Last Update::
              <br />
              Dec 1, 2024
            </div>
            <div className="me-5">
              Inspector:
              <br />
              Inspector A. Okafor
            </div>
          </div>
          Application Progress
          <div className="status-green"></div>
          <div className="application-timeline">
            Application Timeline
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Application Submitted</span> 
                
              </div>
              Nov 15, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Document Review Completed </span> 
                
              </div>
              Dec 1, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Inspection Completed </span> 
                
              </div>
             Dec 1, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Certificate Issued</span> 
                
              </div>
              Dec  1, 2024              
            </div>

            <button type="button" class="btn-view-details btn btn-info">View Details</button>
            <button type="button" class="btn-Download-Certificate btn btn-secondary">  Download Certificate</button>


          </div>
        </div>
        <div className="applicatin-cards">
          <div className="d-flex">
            <p>Meridian Shopping Mall </p>
            <div className="d-flex">
            
            <div className="approved-div">
              <img src={Approved} alt="" />
              Approved
            </div>
          </div>
          </div>
          <p>Application ID: APP-2024-001567</p>
          <div className="status-appliction">
            <div className="">
              Type:
              <br />
              Renewal
            </div>
            <div className="">
              Submitted
              <br />
              Oct 20, 2024
            </div>
            <div className="">
              Last Update::
              <br />
              Nov 25, 2024
            </div>
            <div className="me-5">
              Inspector:
              <br />
              Inspector B. Adeyemi
            </div>
          </div>
          Application Progress
          <div className="status-green"></div>
          <div className="application-timeline">
            Application Timeline
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Application Submitted</span> 
                
              </div>
              Oct20, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Document Review Completed </span> 
                
              </div>
              Nov 25, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Inspection Completed </span> 
                
              </div>
             Nov 25, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Certificate Issued</span> 
                
              </div>
              Nov 25, 2024              
            </div>

            <button type="button" class="btn-view-details btn btn-info">View Details</button>
            <button type="button" class="btn-Download-Certificate btn btn-secondary">  Download Certificate</button>


          </div>
        </div>
        <div className="applicatin-cards3">
          <div className="d-flex">
            <p>Tech Park Office Complex</p>
            <p className="ms-5">  Under Inspectio</p>
            
          </div>
          <p>Application ID: APP-2024-001890</p>
          <div className="status-appliction">
            <div className="">
              Type:
              <br />
              New Certification
            </div>
            <div className="">
              Submitted
              <br />
              Nov 28, 2024
            </div>
            <div className="">
              Last Update::
              <br />
              Dec 3, 2024
            </div>
            <div className="me-5">
              Inspector:
              <br />
              Inspector C. Musa
            </div>
          </div>
          Application Progress
          <div className="status-gray">
          <div className="status-green3"></div></div>
          <div className="application-timeline2">
            Application Timeline
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Application Submitted</span> 
                
              </div>
              Nov 15, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Document Review Completed </span> 
                
              </div>
              Dec 1, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-2">
              <div className="d-flex align-items-center">
                <div className="circle-blue-application"></div>
               <span> Physical Inspection In Progress </span> 
                
              </div>
              Dec  1, 2024              
            </div>

            <button type="button" class="btn-view-details btn btn-info">View Details</button>
            


          </div>
        </div>
        <div className="applicatin-cards3">
          <div className="d-flex">
            <p>Green Valley Apartments</p>
            <div className="Pending-div">
              Pending Review
            </div>
          </div>
          <p>Application ID: APP-2024-002001</p>
          <div className="status-appliction">
            <div className="">
              Type:
              <br />
              New Certification
            </div>
            <div className="">
              Submitted
              <br />
              Dec 2, 2024
            </div>
            <div className="">
              Last Update::
              <br />
              Dec 2, 2024
            </div>
            <div className="me-5">
              Inspector:
              <br />
              Not assigned
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <p className="m-0">Application Progress</p>
          
          <p className="m-0 pe-4">25%</p>

          </div>

          <div className="status-gray">
          <div className="status-green4"></div></div>
          <div className="application-timeline3">
            Application Timeline
            <div className="d-flex justify-content-between mt-3">
              <div className="d-flex align-items-center">
                <div className="circle-green-application"></div>
               <span>Application Submitted</span> 
                
              </div>
              Nov 15, 2024
              
            </div>
            <div className="d-flex justify-content-between mt-3">
              <div className="d-flex align-items-center">
                <div className="circle-gray-application"></div>
               <span>Document Review Completed </span> 
                
              </div>
              Dec 1, 2024
              
            </div>
            

            <button type="button" class="btn-view-details btn btn-info">View Details</button>
           


          </div>
        </div>
      </div>
    </>
  );
}
export default Application;
