import React from "react";
import '../css/footer.css' // Importing separate CSS file
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 */}
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We provide the best services for web development, UI/UX, and
            full-stack solutions.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link as={Link} to='/'>Home</Link></li>
            <li><Link as={Link} to='/products'>Products</Link></li>
            <li><Link as={Link} to='/newProducts'>NewProducts</Link></li>
            <li><Link as={Link} to='/signup'>SignUp</Link></li>
            <li><Link as={Link} to='/login'>Login</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: sundharsms309@.com</p>
          <p>Phone: +91 93449 80469</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 sundhar.dev. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;