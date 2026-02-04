import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollToTopButton from './components/ScrollToTopButton'
import Home from './components/Home/VB'
import ContactBanner from './components/ContactUs/ContactBanner'
import ContactPage from './components/ContactUs/ContactPage'
import AboutUsPage from './components/AboutUs/AboutUsPage'
import ProjectsAndProductsPage from './components/Products&Projects/ProjectsAndProductsPage'
import GalleryPage from './components/Products&Projects/GalleryPage'
import SuccessStories, { AllProjectsPage } from './components/Products&Projects/SuccessStories'
import ProductDetailPage from './components/Products&Projects/ProductDetailPage'
import './App.css'

function AppRoutes() {
  const location = useLocation();
  const hideNavbar =
    location.pathname.startsWith("/product/") ||
    location.pathname === "/all-projects" ||
    location.pathname === "/projects/gallery" ||
    location.pathname.startsWith("/projects/gallery");

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contacts" element={
          <>
            <ContactBanner />
            <ContactPage />
          </>
        } />
        <Route path="/projects" element={<ProjectsAndProductsPage />} />
        <Route path="/projects/gallery" element={<GalleryPage />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/product/:slug/:typeSlug" element={<ProductDetailPage />} />
        <Route path="/all-projects" element={<AllProjectsPage />} />
      </Routes>
      {!hideNavbar && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ScrollToTopButton />
      <AppRoutes />
    </Router>
  )
}

export default App
