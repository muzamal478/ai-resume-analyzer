import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">AI Resume Analyzer</div>
      <div className="nav-links">
        <a href="#upload">Upload</a>
        <a href="#result">Results</a>
        <a href="#footer">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
