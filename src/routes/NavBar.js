import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import UserContext from "../UserContext";

function NavBar({ logout }) {
  const { currentUser } = useContext(UserContext);
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsCollapsed(!isCollapsed);
  };

  console.debug("NavBar", "currentUser=", currentUser);

  function loggedInNav() {
    return (
      <ul className="navbar-nav ml-auto">
        <li className="nav-item">
          <Link
            className="nav-link"
            to="/companies"
            onClick={() => setIsCollapsed(true)}
          >
            Companies
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className="nav-link"
            to="/jobs"
            onClick={() => setIsCollapsed(true)}
          >
            Jobs
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className="nav-link"
            to="/profile"
            onClick={() => setIsCollapsed(true)}
          >
            Profile
          </Link>
        </li>
        <li className="nav-item">
          <span className="nav-link">
            Welcome {currentUser.firstName || currentUser.username}!
          </span>
        </li>
        <li className="nav-item">
          <Link
            className="nav-link"
            to="/"
            onClick={() => {
              setIsCollapsed(true);
              logout();
            }}
          >
            Log out {currentUser.username}
          </Link>
        </li>
      </ul>
    );
  }

  function loggedOutNav() {
    return (
      <ul className="navbar-nav ml-auto">
        <li className="nav-item">
          <Link
            className="nav-link"
            to="/login"
            onClick={() => setIsCollapsed(true)}
          >
            Login
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className="nav-link"
            to="/signup"
            onClick={() => setIsCollapsed(true)}
          >
            Sign Up
          </Link>
        </li>
      </ul>
    );
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Jobly
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNavbar}
          aria-controls="navbarNav"
          aria-expanded={!isCollapsed}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse ${!isCollapsed ? "show" : ""}`}
          id="navbarNav"
        >
          {currentUser ? loggedInNav() : loggedOutNav()}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
