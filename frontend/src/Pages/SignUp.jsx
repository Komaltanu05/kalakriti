import React from "react";
import { Link } from "react-router-dom";
import "./SignUp.css";

function SignUp() {
  return (
    <div className="backgroundImage d-flex justify-content-center align-items-center">
      <div className="card signup-card shadow-lg">
        <div className="card-body">
          <form className="signup-form">

            <h1>Welcome to Kalakriti</h1>

            <label>Name</label>
            <input type="text" placeholder="Enter your full name" />

            <label>Email</label>
            <input type="email" placeholder="Enter your email" />

            <label>Password</label>
            <input type="password" placeholder="Enter your password" />

            <button type="button" className="btn btn-success">
              SignUp
            </button>

            <p className="login-text">
              Already have an account? <Link to="/login">Login here</Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;