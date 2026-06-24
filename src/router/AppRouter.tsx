import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Industries from '../pages/Industries';
import WhyBuggcy from '../pages/WhyBuggcy';
import Portfolio from '../pages/Portfolio';
import Blog from '../pages/Blog';
import Careers from '../pages/Careers';
import Contact from '../pages/Contact';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/industries" element={<Industries />} />
      <Route path="/why-buggcy" element={<WhyBuggcy />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
