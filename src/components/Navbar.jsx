import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/posts">Posts</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/forms">Forms</NavLink>
    </nav>
  );
};

export default Navbar;