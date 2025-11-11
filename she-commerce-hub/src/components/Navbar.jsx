import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();        // clears user state
    navigate("/");   // redirect to home after logout
  };

  return (
    <nav className={styles.navbar}>
      {/* Left side navigation */}
      <div className={styles.navLinks}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/marketplace"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Marketplace
        </NavLink>
        <NavLink
          to="/community"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Community
        </NavLink>
      </div>

      {/* Right side auth links */}
      <div className={styles.authLinks}>
        {!user ? (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              Login
            </NavLink>
            <NavLink to="/register" className={styles.registerButton}>
              Create an Account
            </NavLink>
          </>
        ) : (
          <button className={styles.registerButton} onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
