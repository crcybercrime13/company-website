/**
 * Routing Configuration
 * Defines all public routes and their respective components within the MainLayout.
 */
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About/About';
import Services from '../pages/Services/Services';
import Training from '../pages/SkillDevelopment/Training';
import Report from '../pages/ReportCrime/Report';
import Contact from '../pages/Contact/Contact';
import Gallery from '../pages/Gallery/Gallery';
import Jobs from '../pages/Recruitment/Jobs';
import ProgramDetail from '../pages/SkillDevelopment/ProgramDetail';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="about/:section" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:type" element={<Services />} />
        <Route path="skill-development" element={<Training />} />
        <Route path="skill-development/:programId" element={<ProgramDetail />} />
        <Route path="report-crime" element={<Report />} />
        <Route path="contact" element={<Contact />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="recruitment/jobs" element={<Jobs />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
