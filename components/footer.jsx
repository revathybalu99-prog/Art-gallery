import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div className="footer-section" >
              <h2>Main Links</h2>
              <ul className="nav flex-column  link-list" >
                <li className="nav-item">
                  <Link to="/" className="nav-link">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/portrait" className="nav-link">
                    Portrait
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/nature" className="nav-link">
                    Nature
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/handmade" className="nav-link">
                    Handmade Painting
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/oil-painting" className="nav-link">
                    Oil Painting
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="footer-section">
              <h2>Information</h2>
              <ul className="nav flex-column  link-list">
                <li className="nav-item">
                  <Link to="/about" className="nav-link">
                    About Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/contact" className="nav-link">
                    Contact Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/terms" className="nav-link">
                    Terms of Use
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/privacy" className="nav-link">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="footer-section">
              <h2>Contact Us</h2>
              <ul className="contact-info">
                <li>Email: abc@sample.com</li>
                <li>Contact no: 123-654-789</li><br/>
                <li><i class="bi bi-geo-alt"style={{fontSize:"20px"}}></i>Address: abcdefghi address</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};


