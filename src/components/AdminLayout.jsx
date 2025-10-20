import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MapPin, 
  FileText, 
  Calendar, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Shield,
  BarChart3,
  MessageSquare,
  Camera
} from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminInfo, setAdminInfo] = useState(null);

  // Check authentication on mount
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('safarivista_admin');
    const timestamp = localStorage.getItem('safarivista_admin_timestamp');
    
    // Session expires after 8 hours
    const EIGHT_HOURS = 8 * 60 * 60 * 1000;
    const isExpired = timestamp && (Date.now() - parseInt(timestamp)) > EIGHT_HOURS;
    
    if (!isAuthenticated || isExpired) {
      localStorage.removeItem('safarivista_admin');
      localStorage.removeItem('safarivista_admin_timestamp');
      navigate('/admin/login');
    } else {
      setAdminInfo({
        username: 'safariadmin',
        loginTime: new Date(parseInt(timestamp)).toLocaleString(),
        role: 'Super Administrator'
      });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('safarivista_admin');
    localStorage.removeItem('safarivista_admin_timestamp');
    navigate('/admin/login');
  };

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      path: '/admin/dashboard',
      description: 'Overview & Analytics'
    },
    {
      icon: MapPin,
      label: 'Tours',
      path: '/admin/tours',
      description: 'Manage Safari Tours'
    },
    {
      icon: FileText,
      label: 'Blog Posts',
      path: '/admin/blog',
      description: 'Content Management'
    },
    {
      icon: Calendar,
      label: 'Bookings',
      path: '/admin/bookings',
      description: 'Tour Reservations'
    },
    {
      icon: Camera,
      label: 'Gallery',
      path: '/admin/gallery',
      description: 'Photo Management'
    },
    {
      icon: MessageSquare,
      label: 'Messages',
      path: '/admin/messages',
      description: 'Contact Inquiries'
    },
    {
      icon: Settings,
      label: 'Settings',
      path: '/admin/settings',
      description: 'System Configuration'
    }
  ];

  const isActiveRoute = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  if (!adminInfo) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ivory">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-gradient-to-b from-navy to-slate-900 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:relative lg:translate-x-0 flex flex-col`}>
        
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
              <Shield className="text-navy" size={20} />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Admin Panel</h1>
              <p className="text-gold text-sm font-semibold">SafariVista</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white hover:text-gold transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Admin Info */}
        <div className="p-6 border-b border-slate-700 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-500 rounded-full flex items-center justify-center">
              <Users className="text-navy" size={20} />
            </div>
            <div>
              <p className="text-white font-semibold">{adminInfo.username}</p>
              <p className="text-slate-300 text-sm font-medium">{adminInfo.role}</p>
              <p className="text-gold text-xs font-medium">Since {adminInfo.loginTime}</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <nav className="p-6">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = isActiveRoute(item.path);
                
                return (
                  <li key={item.path}>
                    <button
                      onClick={() => {
                        navigate(item.path);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all duration-200 text-left group ${
                        isActive
                          ? 'bg-gold text-navy shadow-lg'
                          : 'text-white hover:bg-slate-800 hover:text-gold'
                      }`}
                    >
                      <Icon size={20} className={isActive ? 'text-navy' : 'text-slate-200 group-hover:text-gold'} />
                      <div>
                        <p className={`font-semibold ${isActive ? 'text-navy' : 'text-white'}`}>
                          {item.label}
                        </p>
                        <p className={`text-xs font-medium ${isActive ? 'text-navy/70' : 'text-slate-300'}`}>
                          {item.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Logout Button - Fixed at bottom */}
        <div className="p-6 border-t border-slate-700 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200 group"
          >
            <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
            <span className="font-medium">Sign Out</span>
          </button>
          
          <div className="mt-4 pt-4 border-t border-slate-700">
            <button
              onClick={() => navigate('/')}
              className="w-full text-ivory/70 hover:text-gold text-sm transition-colors"
            >
              ← Back to Website
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-0 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-slate-200 px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Menu size={24} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {menuItems.find(item => isActiveRoute(item.path))?.label || 'Admin Dashboard'}
                </h1>
                <p className="text-slate-600 text-sm">
                  {menuItems.find(item => isActiveRoute(item.path))?.description || 'Manage your safari business'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-slate-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>System Online</span>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{adminInfo.username}</p>
                <p className="text-xs text-slate-600">{adminInfo.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content - Scrollable */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;