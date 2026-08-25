import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import WeatherStatusBar from './components/WeatherStatusBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuickFloatingCTA from './components/QuickFloatingCTA';
import BookingModal from './components/BookingModal';
import PackageDetailModal from './components/PackageDetailModal';
import VideoModal from './components/VideoModal';
import TripVoucherModal from './components/TripVoucherModal';

// Dedicated Page Views
import HomePage from './pages/HomePage';
import PackagesPage from './pages/PackagesPage';
import TariffPage from './pages/TariffPage';
import ValparaiGuidePage from './pages/ValparaiGuidePage';
import RoutesPage from './pages/RoutesPage';
import AboutDriversPage from './pages/AboutDriversPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingModalData, setBookingModalData] = useState({});
  const [selectedPackageForModal, setSelectedPackageForModal] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);
  const [voucherData, setVoucherData] = useState({});

  const handleOpenBookingModal = (data = {}) => {
    setBookingModalData(data);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  const handleSelectPackageForDetail = (pkg) => {
    setSelectedPackageForModal(pkg);
  };

  const handleClosePackageDetail = () => {
    setSelectedPackageForModal(null);
  };

  const handleOpenTripVoucher = (data = {}) => {
    setVoucherData(data);
    setIsVoucherModalOpen(true);
  };

  const handleCloseTripVoucher = () => {
    setIsVoucherModalOpen(false);
  };

  return (
    <BrowserRouter>
      {/* Scroll restoration helper */}
      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-brand-500 selection:text-white">
        {/* Top Live Weather & Checkpost Status Bar */}
        <WeatherStatusBar />

        {/* Global Navigation Header */}
        <Navbar onOpenBookingModal={handleOpenBookingModal} />

        {/* Main Routed Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  onOpenBookingModal={handleOpenBookingModal}
                  onOpenVideoModal={() => setIsVideoModalOpen(true)}
                  onOpenTripVoucher={handleOpenTripVoucher}
                />
              } 
            />

            <Route 
              path="/packages" 
              element={
                <PackagesPage 
                  onSelectPackage={handleSelectPackageForDetail}
                  onOpenBookingModal={handleOpenBookingModal}
                />
              } 
            />

            <Route 
              path="/tariff" 
              element={
                <TariffPage 
                  onOpenBookingModal={handleOpenBookingModal}
                  onOpenTripVoucher={handleOpenTripVoucher}
                />
              } 
            />

            <Route 
              path="/valparai-guide" 
              element={
                <ValparaiGuidePage 
                  onOpenBookingModal={handleOpenBookingModal}
                />
              } 
            />

            <Route 
              path="/routes" 
              element={
                <RoutesPage 
                  onOpenBookingModal={handleOpenBookingModal}
                />
              } 
            />

            <Route 
              path="/about" 
              element={
                <AboutDriversPage 
                  onOpenBookingModal={handleOpenBookingModal}
                />
              } 
            />

            <Route 
              path="/contact" 
              element={
                <ContactPage />
              } 
            />

            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Quick Action CTA */}
        <QuickFloatingCTA onOpenBookingModal={handleOpenBookingModal} />

        {/* Booking Dialog Modal */}
        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={handleCloseBookingModal}
          initialData={bookingModalData}
        />

        {/* Package Full Itinerary Timeline Modal */}
        <PackageDetailModal
          pkg={selectedPackageForModal}
          onClose={handleClosePackageDetail}
          onOpenBookingModal={handleOpenBookingModal}
        />

        {/* 60-Second Virtual Tour Video Reel Modal */}
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          onOpenBookingModal={handleOpenBookingModal}
        />

        {/* Official Digital Trip Estimate Slip / Receipt Modal */}
        <TripVoucherModal
          isOpen={isVoucherModalOpen}
          onClose={handleCloseTripVoucher}
          voucherData={voucherData}
        />
      </div>
    </BrowserRouter>
  );
}
