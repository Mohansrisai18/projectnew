import React from 'react';
import { Link } from 'react-router-dom';
import './index.css';

class Navbar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false,
    };
    this.toggleMenu = this.toggleMenu.bind(this);
  }

  toggleMenu() {
    this.setState((prevState) => ({
      isOpen: !prevState.isOpen,
    }));
  }

  render() {
    const { isOpen } = this.state;
    return (
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <Link to="/">
              <img
                src="https://img.freepik.com/premium-photo/minimalistic-letter-r-logo-brand_1054941-10959.jpg?w=740"
                alt="Logo"
                className="logo-image"
              />
            </Link>

            <div className="nav-right">
              <div className="md-hidden">
                <button
                  onClick={this.toggleMenu}
                  className="toggle-button"
                  aria-label="Toggle navigation"
                >
                  <svg
                    className="icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                    />
                  </svg>
                </button>
              </div>
              <div className={`nav-menu ${isOpen ? 'block' : 'hidden'}`}>
                <div className="nav-items">
                  <Link to="/" className="nav-link">Home</Link>
                  <Link to="/admin" className="nav-link">Admin</Link>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/Login/Userregistration" className="nav-link">Register</Link>
                  <Link to="/About" className="nav-link">About Us</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
