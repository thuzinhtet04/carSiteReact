
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { ListingsPage } from './pages/ListingsPage';
import { SellPage } from './pages/SellPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { InquiryPage } from './pages/InquiryPage';
import { AdminPage } from './pages/AdminPage';
import { NewCarsPage } from './pages/NewCarsPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { CarProvider } from './context/CarContext';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <CarProvider>
        <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen font-sans antialiased text-gray-900 bg-white">
            <Header />
            <main className="flex-grow">
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/shop" element={<ListingsPage />} />
                <Route path="/new" element={<NewCarsPage />} />
                <Route path="/sell" element={<SellPage />} />
                <Route path="/car/:id" element={<CarDetailPage />} />
                <Route path="/car/:id/inquiry" element={<InquiryPage />} />
                <Route path="/admin" element={<AdminPage />} />
            </Routes>
            </main>
            <Footer />
        </div>
        </Router>
    </CarProvider>
  );
};

export default App;
