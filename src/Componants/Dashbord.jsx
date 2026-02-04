import React from "react";
import "../Componants/Dashbord.css";
import { Link, useParams } from "react-router-dom";
import Navbar from "../Componants/Navbar";
import logo1 from "../Assets/dashbord-logo1.png";
import logo2 from "../Assets/dashbord-logo2.png";
import logo3 from "../Assets/dashbord-logo3.png";
import logo4 from "../Assets/dashbord-logo4.png";
import logo5 from "../Assets/dashbord-logo5.png";
import logo6 from "../Assets/dashbord-logo6.png";

function Dashbord() {
  const {userFname,userLname}=useParams();
   
  return (
    <>
      <Navbar />
      <div className="dashbord-main">
        <div className="welcome-customer">
          <p className="fs-3 m-0">Welcome, {userFname} {userLname}</p>
          <p className="welcome-p2">
            Manage your property fire safety compliance from one dashboard
          </p>
        </div>
        <div className="cards-container-dashbord">
          <div className="card1-dashbord">
            <img src={logo1} alt="" />
            <p className="m-0 fs-4">3</p>
            <p className="m-0">Total Properties</p>
          </div>
          <div className="card1-dashbord">
            <img src={logo2} alt="" />
            <p className="m-0 pt-1 ps-2 fs-4">2</p>
            <p className="m-0 ps-2">Certified</p>
          </div>
          <div className="card1-dashbord">
            <img src={logo3} alt="" />
            <p className="m-0 pt-1 ps-2 fs-4">1</p>
            <p className="m-0 ps-2">Pending Review</p>
          </div>
          <div className="card1-dashbord">
            <img src={logo4} alt="" />
            <p className="m-0 pt-1 ps-2 fs-4">0</p>
            <p className="m-0 ps-2">Action Required</p>
          </div>
        </div>
        <div className="quick-actions-dashbord">
          <p className="quick-actions-text m-0">Quick Actions</p>
          <div className="quick-actions-elements">
            <div className="quick-actions-newproperty">
              + Register New Property
            </div>
            <div className="quick-actions-Applications">
              <img src={logo5} alt="" className="me-2" />
              View Applications
            </div>
            <div className="quick-actions-Certificate">
              <img src={logo6} alt="" className="me-2" />
              Verify Certificate
            </div>
          </div>
        </div>
        <div className="myproperties-dashbord">
          <div className="myproperties-dashbord-upperdiv">
            <div className="ms-3">My Properties</div>
            <form action="">
              <Link to="/Register_property" className="login1-otp">
              <button
                type="button"
                class="btn-add-property-dashbord btn btn-success"
              >
                + Add Property
              </button>
              </Link>
            </form>
          </div>
          <div className="">
            <div className="plaza-hotel-card">
              <p className="plaza-hotel-text m-0">Plaza Hotel Lagos</p>
              <div className="d-flex justify-content-between m-0">
                <p className="Hotel-Victoria-text">
                  Hotel • Victoria Island, Lagos
                </p>
                <div className="Certified-div">Certified</div>
              </div>
              <div className="Certificate-Expiry">
                <p className="Hotel-Victoria-text m-0">Certificate Expiry:</p>
                <p className="Hotel-Compliance-text">Compliance:</p>
              </div>
              <div className="d-flex justify-content-between m-0 p-0">
                <p className="Hotel-Victoria-text">Dec 15, 2025</p>
                <div className="d-flex justify-content-between m-0 p-0">
                  <div className="status"></div>
                  <p className="status-certificate">100%</p>
                </div>
              </div>
            </div>
            <div className="plaza-hotel-card mt-3">
              <p className="plaza-hotel-text m-0">Meridian Shopping Mall</p>
              <div className="d-flex justify-content-between m-0">
                <p className="Hotel-Victoria-text">
                  Commercial • Abuja Central
                </p>
                <div className="Certified-div">Certified</div>
              </div>
              <div className="Certificate-Expiry">
                <p className="Hotel-Victoria-text m-0">Certificate Expiry:</p>
                <p className="Hotel-Compliance-text">Compliance:</p>
              </div>
              <div className="d-flex justify-content-between m-0 p-0">
                <p className="Hotel-Victoria-text">Dec 15, 2025</p>
                <div className="d-flex justify-content-between m-0 p-0">
                  <div className="status"></div>
                  <p className="status-certificate">100%</p>
                </div>
              </div>
            </div>
            <div className="plaza-hotel-card mt-3">
              <p className="plaza-hotel-text m-0">Tech Park Office Complex</p>
              <div className="d-flex justify-content-between m-0">
                <p className="Hotel-Victoria-text">
                  Office Building • Ikeja, Lagos
                </p>
                <div className="Certified-div2">Pending Review</div>
              </div>
              <div className="Certificate-Expiry">
                <p className="Hotel-Victoria-text m-0">Certificate Expiry:</p>
                <p className="Hotel-Compliance-text">Compliance:</p>
              </div>
              <div className="d-flex justify-content-between m-0 p-0">
                <p className="Hotel-Victoria-text">......</p>
                <div className="d-flex justify-content-between m-0 p-0">
                  <div className="status2">
                    <div className="status3"></div>
                  </div>
                  <p className="status-certificate">75%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="recent-notifications">
          <p className="ms-4 mt-3">Recent Notifications</p>
          <div className="notifications-card">
              <div className="d-flex mt-2">
                <div className="div-color align-self-center ms-2"></div>
                <div className="align-self-center ms-2">Certificate approved for Plaza Hotel Lagos    </div>
              </div>
              <p className="notification-time"> 2 hours ago</p>
          </div>
          <div className="notifications-card mt-3">
              <div className="d-flex mt-2">
                <div className="div-color1 align-self-center ms-2"></div>
                <div className="align-self-center ms-2">Inspection scheduled for Tech Park Office -Dec 12, 2024   </div>
              </div>
              <p className="notification-time"> 1 day ago</p>
          </div>
          <div className="notifications-card mt-3">
              <div className="d-flex mt-2">
                <div className="div-color2 align-self-center ms-2"></div>
                <div className="align-self-center ms-2">Reminder: Meridian Mall certificate expires in   45 days   </div>
              </div>
              <p className="notification-time"> 3 days ago</p>
          </div>
          
        </div>
      </div>
    </>
  );
}
export default Dashbord;
