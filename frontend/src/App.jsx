import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import ListingDetailPage from './pages/ListingDetailPage';
import CreateListingPage from './pages/CreateListingPage';
import MyTripsPage from './pages/MyTripsPage';
import HostDashboardPage from './pages/HostDashboardPage';
import OwnerServicesPage from './pages/OwnerServicesPage';

export default function App() {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [searchFilters, setSearchFilters] = useState({});

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header
              onOpenSearch={() => setSearchModalOpen(true)}
              onOpenAuth={handleOpenAuth}
            />

            <div style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<HomePage searchFilters={searchFilters} />} />
                <Route path="/listing/:id" element={<ListingDetailPage onOpenAuth={handleOpenAuth} />} />
                <Route path="/create-listing" element={<CreateListingPage onOpenAuth={handleOpenAuth} />} />
                <Route path="/trips" element={<MyTripsPage onOpenAuth={handleOpenAuth} />} />
                <Route path="/host-dashboard" element={<HostDashboardPage onOpenAuth={handleOpenAuth} />} />
                <Route path="/owner-services" element={<OwnerServicesPage onOpenAuth={handleOpenAuth} />} />
              </Routes>
            </div>

            <Footer />

            {/* Global Modals */}
            <SearchModal
              isOpen={searchModalOpen}
              onClose={() => setSearchModalOpen(false)}
              onSearch={(filters) => setSearchFilters(filters)}
            />

            <AuthModal
              isOpen={authModalOpen}
              onClose={() => setAuthModalOpen(false)}
              initialMode={authMode}
            />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
