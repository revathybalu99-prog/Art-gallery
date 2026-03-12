import React from "react";
import { Logo } from "../assert/index.js";
import { Link } from "react-router-dom";
import "../style/header.css"

export default function Header() {
  return (

    <div className="header ">
      <nav className=" navbar navbar-expand-lg " >
        <div className="container-fluid">
          <div className="col-4">
            <Link to="/"><img src={Logo} alt=""></img></Link>
          </div>
          <div className="col-6">
            <input className="form-control" type="search" placeholder="Search,paintings,arts..." style={{ width: "400px", height: "35px" }}></input>
          </div>

          <div className="col-2 d-flex justify-content-between align-items-center">
           <Link to="product">
            <button className="btn" style={{ fontSize: "20px" }}>Cart
              <i class="bi bi-bag-heart-fill"></i></button>
              </Link>
            <Link to="Login">
              <button className="btn  bg-info">Login</button>
            </Link>
          </div>
        </div>
      </nav>

      <nav className="naa navbar navbar-expand-lg">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="col-4" ></div>
        <div className="collapse navbar-collapse col-6" id="navbarNav" >
          <div className="navbar-nav" style={{ fontSize: "22px", fontFamily: "Britannic Bold" }}>
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/portrait" className="nav-link">
              Portrait
            </Link>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle"
                href="#" role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                Dropdown
              </a>
              <ul class="dropdown-menu">
                <li>
                  <Link to="/nature" className="nav-link" style={{ color: "black" }}>Nature</Link>

                </li>
                <li>
                  <Link to="/handmade" className="nav-link bg-dark text-light">HandMade Painting</Link>
                </li>
                <li>
                  <a class="dropdown-item bg-" href="#">Oil Painting</a>
                </li>
              </ul>
            </li>
            <Link to="/contact-us" className="nav-link">
              Contact Us
            </Link>
          </div>
        </div>
      </nav>
      <br />

    </div>
  )

}

