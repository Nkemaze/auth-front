import React from 'react';
import './App.css';
import Auth from './components/auth-front/Login'
import Signup from './components/auth-front/Signup'
import SendCode from './components/auth-front/forgotten'
import VerifyCode from './components/auth-front/verify-code'
import ChangePassword from './components/auth-front/change-pass'
import Profile from './components/Profile'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<SendCode />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
