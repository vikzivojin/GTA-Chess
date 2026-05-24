import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Clubs from './pages/Clubs';
import Meetups from './pages/Meetups';
import Boards from './pages/Boards';
import MapPage from './pages/Map';
import './styles/global.scss';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/clubs"   element={<Clubs />} />
          <Route path="/meetups" element={<Meetups />} />
          <Route path="/boards"  element={<Boards />} />
          <Route path="/map"     element={<MapPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}
