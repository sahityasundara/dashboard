import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-left">
        <span className="logo">CNAPP</span>
        <span className="dashboard-v2">Dashboard V2</span>
      </div>
      <div className="header-center">
        <input type="text" placeholder="Search anything..." className="search-input" />
      </div>
      <div className="header-right">
        <span className="icon">🔔</span>
        <span className="icon">⚙️</span>
        <div className="user-avatar"></div>
      </div>
    </header>
  );
};

export default Header;