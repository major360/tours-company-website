import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import { NotificationProvider } from './components/NotificationSystem';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Tours from './pages/Tours';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AdminTours from './pages/AdminTours';
import AdminBlog from './pages/AdminBlog';
import AdminBookings from './pages/AdminBookings';
import AdminGallery from './pages/AdminGallery';
import AdminMessages from './pages/AdminMessages';
import AdminSettings from './pages/AdminSettings';

// Component to handle page-aware WhatsApp button
const AppContent = () => {
  const location = useLocation();
  
  const getPageContext = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/about') return 'about';
    if (path === '/tours') return 'tours';
    if (path === '/gallery') return 'gallery';
    if (path === '/blog') return 'blog';
    if (path.startsWith('/blog/')) return 'blog';
    if (path === '/contact') return 'contact';
    return 'home';
  };

  return (
    <div className="min-h-screen bg-navy overflow-x-hidden">
      <Navbar />
      <main>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
      <WhatsAppButton page={getPageContext()} />
      <ScrollToTopButton />
      <ScrollToTop />
    </div>
  );
};

function App() {
  return (
    <NotificationProvider>
      <Router>
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="tours" element={<AdminTours />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          
          {/* Public Routes */}
          <Route path="/*" element={<AppContent />} />
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
