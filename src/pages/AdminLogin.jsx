import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, User, Shield } from 'lucide-react';

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Simple admin credentials (in production, use environment variables)
  const ADMIN_CREDENTIALS = {
    username: 'safariadmin',
    password: 'SafariVista2025!'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (
      credentials.username === ADMIN_CREDENTIALS.username &&
      credentials.password === ADMIN_CREDENTIALS.password
    ) {
      // Set admin session
      localStorage.setItem('safarivista_admin', 'authenticated');
      localStorage.setItem('safarivista_admin_timestamp', Date.now().toString());
      
      // Navigate to admin dashboard
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password. Please try again.');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-slate-900 to-navy flex items-center justify-center px-4">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gold rounded-full blur-xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gold rounded-full blur-2xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Admin Login Card */}
        <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-gold/20 to-yellow-500/20 px-8 py-6 border-b border-slate-700/50">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <Shield className="text-navy" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-playfair font-bold text-ivory">Admin Portal</h1>
                <p className="text-gold text-sm">SafariVista Adventures</p>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="bg-red-500/20 border border-red-500 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Lock className="text-red-400" size={16} />
                    <p className="text-red-400 text-sm font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Username Field */}
              <div>
                <label className="block text-ivory font-medium mb-2">
                  Administrator Username
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ivory/50" size={20} />
                  <input
                    type="text"
                    name="username"
                    value={credentials.username}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-ivory placeholder-ivory/50 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter admin username"
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-ivory font-medium mb-2">
                  Administrator Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ivory/50" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={credentials.password}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-12 pr-12 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-ivory placeholder-ivory/50 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter admin password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-ivory/50 hover:text-ivory transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isLoading
                    ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                    : 'bg-gold text-navy hover:bg-yellow-400 hover:scale-105 shadow-lg'
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <Shield size={20} />
                    <span>Access Admin Dashboard</span>
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials Info */}
            <div className="mt-8 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <h4 className="text-ivory font-medium mb-2 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gold rounded-full"></div>
                <span>Demo Credentials</span>
              </h4>
              <div className="space-y-1 text-sm text-ivory/70">
                <p><strong>Username:</strong> <code className="bg-slate-800 px-2 py-1 rounded">safariadmin</code></p>
                <p><strong>Password:</strong> <code className="bg-slate-800 px-2 py-1 rounded">SafariVista2025!</code></p>
              </div>
              <p className="text-xs text-ivory/50 mt-2">
                In production, these would be stored securely with proper hashing.
              </p>
            </div>
          </div>
        </div>

        {/* Back to Website Link */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-ivory/70 hover:text-gold transition-colors text-sm underline"
          >
            ← Back to SafariVista Website
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;