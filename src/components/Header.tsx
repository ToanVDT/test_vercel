import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-brand">
          <i className="fas fa-ticket-alt"></i>
          <span>BookTickets</span>
        </div>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
