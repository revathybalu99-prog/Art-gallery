import React, { useState } from "react";
import { Image } from "./assert";
import { Eye, EyeSlash } from "react-bootstrap-icons"; 


function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);  

  console.log("name", name);
  console.log("password", password);

  function togglePasswordVisibility() {
    setShowPassword(!showPassword);
  }

  function Fun() {
    if (name === "") {
      alert("Enter the name");
    } else if (password === "") {
      alert("Enter the password");
    } 
    else {
      alert("Login successfully");
    }
  }

 
  
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-6">
            <img src={Image} alt="Logo" />
          </div>
          <div className="col-6">
            <h2>Welcome everyone</h2>
            <h4>As customer</h4>
            <br />
            <br />

            <form onSubmit={Fun}>
              <div className="col-lg-6 col-sm-3 col-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  onBlur={(e) => setName(e.target.value)}
                />
              </div>
              <br />
              <div className="col-6">
                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Password"
                    onBlur={(e) => setPassword(e.target.value)}
                  />
                  <button
                    className="btn btn-outline-secondary bg-black"
                    type="button"
                    onClick={togglePasswordVisibility}
                  >
                    
                    {showPassword ? <EyeSlash/> : <Eye/>}

                  </button>
                </div>
              </div>
              <div className="row">
                <div className="col me-2" style={{ marginLeft: "200px" }}>
                  <a href="#" className="link-Info">
                    Forget Password?
                  </a>
                  <br />
                </div>
              </div>
              <br />

              <div className="">
                <button
                  className="btn btn-dark"
                  type="submit"
                  style={{ width: "305px" }}
                >
                  Log In
                </button>
              </div>
            </form>
            <br />

            <div>
              <b className="ms-4"> Don't have an account?</b>{" "}
              <a href="/Signup" className="link-success">
                
                Register Now
              </a>
            </div>
            <br />

            <i class="bi bi-facebook" style={{ marginRight: "30px", marginLeft: "110px" }}></i>
            <i class="bi bi-google"></i>

            <br />
            <br />
            <br />

            <div className="text-secondary mt-5" style={{ marginLeft: "120px" }}>
              <sub> Powered by KEW </sub>
            </div>
          </div>
        </div>
      </div>


    </>
  );
}

export default Login;