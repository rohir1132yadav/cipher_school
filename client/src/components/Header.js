import React from "react";
import { Link } from "react-router-dom";
import "../styles/components/_header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <h1>CipherSQLStudio</h1>
        </Link>
        <nav className="header__nav">
          <Link to="/" className="header__nav-link">
            Assignments
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
