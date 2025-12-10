import React from "react";
import "./styles/Navbar.css";
import users from "../Pages/Products/assets/user-female.jpg";
import logo from "../Pages/Products/assets/logo-img.jpg";
import { Box } from "@mui/material";
import text from "../Pages/Products/assets/amrutam-logo.png";

const Navbar = ({ toggleSidebar, user }) => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          ☰
        </button>
        <h2 className="logo">
          <img src={logo} alt="logo" className="user-avatar" />{" "}
        </h2>{" "}
        <Box
          component="img"
          src={text}
          alt="Logo"
          sx={{
            height: { xs: 40, sm: 50, md: 60 },
            width: "auto",
            mr: 2,
            backgroundColor: "transparent",
          }}
        />
      </div>
      <div className="nav-right">
        <span className="user-name">{user ? user.name : "Sign In"}</span>
        <img src={users} alt="User Avatar" className="user-avatar" />
      </div>
    </nav>
  );
};

export default Navbar;
