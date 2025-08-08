import './App.css';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';

import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import Loging from './Pages/Loging';
import Register from './Pages/Register';
import Garden from './Pages/Garden';
import MoodJournal from './Pages/MoodJournal';
import ToDoList from './Pages/ToDoList';
import GuidedMeditation from './Pages/GuidedMeditation';
import Affirmations from './Pages/Affirmations';
import Navbar from './Component/Navbar';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Loging />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/garden"
          element={isAuthenticated ? (
            <>
              <Navbar />
              <Garden />
            </>
          ) : (
            <Navigate to="/login" />
          )}
        />
        <Route path="/mood-journal" element={<MoodJournal />} />
        <Route path="/todo-list" element={<ToDoList />} />
        <Route path="/guided-meditation" element={<GuidedMeditation />} />
        <Route path="/affirmations" element={<Affirmations />} />
      </Routes>
    </div>
  );
}

export default App;
