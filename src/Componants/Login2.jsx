import React, {useState} from "react";
import { Link, useNavigate} from "react-router-dom";
import userData from "./UserData.json"
import "../Componants/Login2.css";
import logo1 from "../Assets/logo1.svg";
import mail2 from "../Assets/email2.png";

function Login2() {
  const [email, setEmail]= useState("");
  const [error, setError] = useState("");
  const navigate= useNavigate();

  const handelLogin=()=>{
    setError("")
     const user= userData.users.find(
      (u)=>u.username===email
     );
     if(user){
      navigate('/Dashbord');
     }else{
      setError(alert("Invalid Email ID"))
     }

  }
  return (
    <>
    <div><span className="text-success fw-bold">Email:-</span> <span className="text-primary">{email}</span></div>
      <div className="login-body">
        <div className="login-password-container">
          <div className="logo-upper">
            <img src={logo1} className="mainlogo1" alt="" />
            <p className="logo-text">
              Property Owner Portal
              <br />
              Federal Fire Service - National Compliance System
            </p>
          </div>

          <form action="" className="px-4">
            <Link to="/Login1" className="login1-otp">
              <button type="button" class="btn-pass-password1 btn btn-lg ">
                Password
              </button>
            </Link>
            <Link to="/Login2" className="login1-otp">
              <button type="button" class="btn-pass-otp1 btn btn-light btn-lg">
                OTP
              </button>
            </Link>

            <div class="mb-3 mt-4 text-secondary">
              <label for="exampleInputEmail1" class="form-label">
                Email address
              </label>
              <img src={mail2} alt="" className="mail-logo" />
              <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                placeholder="Email Here-"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
              />
            </div>
            <button
              type="button"
              class="btn-pass-Send-OTP btn btn-light btn-lg shadow"
              disabled={email.trim()===""}
            >
              Send OTP to Email
            </button>
            
              <button
                type="button"
                class="btn-pass-login btn btn-light btn-lg shadow"
                onClick={handelLogin}
                disabled={email.trim()===""}
              >
                Login
              </button>
            

            <p className="forgot-password">Forgot Password?</p>
            <hr className="horizontalrural mt-4" />
            <p className="account-text">Don’t have an account?</p>
           
              <button
                type="button"
                class="btn-pass-Register btn btn-lg shadow btn-outline-success "
                disabled={email===""}
                onClick={handelLogin}

              >
                Register New Property
              </button>
           
          </form>
          {error && <p>⚠️ {error}</p>}
        </div>
      </div>
    </>
  );
}
export default Login2;
