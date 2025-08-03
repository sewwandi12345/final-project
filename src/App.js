import React from 'react';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Header from './Components/HeaderContent/Header.jsx';
import Footer from './Components/FooterContent/Footer.jsx';
import Body from './Components/BodyContent/Body.jsx';
import Gallery from './Components/Gallery/Gallery.jsx';
import Details from './Components/Places Details/Details.jsx';
import Services from './Components/Services/Services.jsx';
import Places from './Components/Places/Places.jsx';
import Guiderspage from './Components/Guiders/Guiderspage.jsx';
import Hotel from './Components/Hotel & Resort/Hotel.jsx';
import Transportation from './Components/Transportation/Transportation.jsx';
import Travel from './Components/Travel Guiding/Travel.jsx';
import Login from './Components/Login/Login.jsx';
import Event from './Components/Event/Event.jsx';
import SearchResults from './Components/Search/SearchResults.jsx'; // ✅ You need this component


export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<><Body /><Footer /></>} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/services" element={<Services />} />
        <Route path="/places" element={<Places />} />
        <Route path="/guiders" element={<Guiderspage />} />
        <Route path="/hotel-resort" element={<Hotel />} />
        <Route path="/places-details"element={<Details/>}/>
        <Route path="/transportation" element={<Transportation />} />
        <Route path="/travel-guiding" element={<Travel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/event" element={<><Event /><Footer /></>} />
        <Route path="*" element={<p style={{ padding: 20 }}>404 Page not found</p>} />
      </Routes>
    </>
  );
}
