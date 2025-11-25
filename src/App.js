import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from 'react-router-dom';
import Login from './pages/login/login';
import Register from './pages/register/register';
import Home from './pages/home/home';
import NavBar from './components/navBar/navBar';
import ContactList from './pages/contacts/ContactList';
import ContactForm from './pages/contacts/ContactForm';
import './App.css';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Router>
      {isAuthenticated && (
        <NavBar setIsAuthenticated={setIsAuthenticated} />
      )}
      <div className="container">
        <Routes>
          <Route
            path="/"
            element={
              !isAuthenticated ? (
                <Navigate to="/login" />
              ) : (
                <Home currentUser={currentUser} />
              )
            }
          />
          <Route
            path="/login"
            element={
              <Login
                setIsAuthenticated={setIsAuthenticated}
                setCurrentUser={setCurrentUser}
              />
            }
          />
          <Route path="/register" element={<Register />} />
          <Route
            path="/lista"
            element={
              isAuthenticated ? (
                <ContactList />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/add-contact"
            element={
              isAuthenticated ? (
                <ContactForm />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/edit-contact/:id"
            element={
              isAuthenticated ? (
                <ContactForm />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
