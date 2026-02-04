import React, {useState,} from "react";
import { Link, useNavigate } from "react-router-dom";
import userData from "./UserData.json";
import "../Componants/Login1.css";
import logo1 from "../Assets/logo1.svg";
import mail2 from "../Assets/email2.png";
import lock from "../Assets/lock.png";

function Login1() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate=useNavigate();

  const handelLogin=()=>{
    setError('');
    if(!username || !password){
      setError(alert("Please enter Username and Password"));
      return;
      }

      const user = userData.users.find(
    (u)=>u.username===username && u.password===password
   );
   
    if(user){
      navigate('/Dashbord')
    }else{
      setError(alert("Username or Password is Incorrect"))
    }
    
  }

  return (
    <>
    <div><span className="text-success fw-bold">Email:-</span><span className="text-primary">{username}</span><span className="text-success fw-bold ms-3"> Password:-</span><span className="text-primary">{password}</span></div>
    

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
            <button type="button" class="btn-pass-password btn btn-lg">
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
                Email address
              </label>
              <img src={mail2} alt="" className="mail-logo" />
              <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                placeholder="Enter Your Email"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
                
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
                placeholder="Password Here"
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>
            
              <button
                type="submit"
                class="btn-pass-login btn btn-light btn-lg shadow"
                onClick={handelLogin}
                disabled={username==="" || password===""}
               
              >
                Login
              </button>
          
            <p className="forgot-password">Forgot Password?</p>
            <hr className="horizontalrural mt-4" />
            <p className="account-text">Don’t have an account?</p>
            
              <button
                type="button"
                class="btn-pass-Register btn btn-lg shadow btn-outline-success "
                onClick={handelLogin}
                disabled={username==="" || password===""}
              >
                Register New Property
              </button>
            
          </form>
            {/* {error && <p>⚠️ {error}</p>} */}
        </div>
      </div>
    </>
  );
}
export default Login1;

