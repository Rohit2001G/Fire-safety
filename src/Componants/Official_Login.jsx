import React from "react";
import { Link } from "react-router-dom";
import "../Componants/Official_Login.css";
import logo1 from "../Assets/logo1.svg";
import federal from "../Assets/federal.svg";
import mail2 from "../Assets/email2.png";
import lock from "../Assets/lock.png";

function Official_Login() {
  return (
    <>
      <div className="login-body">
        <div className="login-password-container">
          <div className="logo-upper">
            <img src={logo1} className="mainlogo1" alt="" />
            <p className="logo-text">
              Admin Porta
              <br />
              Federal Fire Service Nigeria
            </p>
          </div>

          <form action="" className="px-4">
            <Link to="/Login1" className="login1-otp">
              <button type="button" class="btn-pass-password btn btn-lg ">
                Password
              </button>
            </Link>
            <Link to="/Login2" className="login1-otp">
              <button type="button" class="btn-pass-otp btn btn-light btn-lg">
                OTP
              </button>
            </Link>

            <div class="mb-3 mt-4 text-secondary">
              <label for="exampleInputEmail1" class="form-label">
                Access Level
              </label>
              <img src={federal} alt="" className="mail-logo" />
              <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                placeholder="          Federal Level"
              />
            </div>
            <div class="mb-3 mt-3 text-secondary">
              <label for="exampleInputEmail1" class="form-label">
                Email address
              </label>
              <img src={mail2} alt="" className="mail-logo" />
              <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                placeholder="          admin@federalfire.gov.ng"
              />
            </div>
            <div class="mb-3 text-secondary">
              <label for="exampleInputPassword1" class="form-label">
                Password
              </label>
              <img src={lock} alt="" className="lock-logo" />
              <input
                type="password"
                class="form-control"
                id="exampleInputPassword1"
                placeholder="          Enter Your Password"
              />
            </div>
            <div className="d-flex justify-content-between">
              <div>
                <input type="checkbox" className="remember-me" />
                Remember me
              </div>
              <div className="text-primary">Forgot Password?</div>
            </div>
            <Link to="/Admin_dashbord" className="login1-otp">
              <button
                type="button"
                class="btn-pass-login btn btn-light btn-lg shadow"
              >
                Login to Admin Portal{" "}
              </button>
            </Link>
            
          </form>
          <div className="secure-access-container">
            <span>Secure Access:</span>  This portal is restricted to authorized
Federal Fire Service personnel only.
          </div>
        </div>
      </div>
    </>
  );
}
export default Official_Login;
