import React from 'react'
import { Link } from 'react-router-dom';
import './navbar.css';

function Navbar() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/garden">Garden</Link> |
        <Link to="/mood-journal">Mood Journal</Link> |
        <Link to="/todo-list">To-Do List</Link> |
        <Link to="/guided-meditation">Guided Meditation</Link> |
        <Link to="/affirmations">Affirmations</Link>
      </nav>
    </div>
  )
}

export default Navbar;
