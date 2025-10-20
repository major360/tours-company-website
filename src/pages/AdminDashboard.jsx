import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  MapPin, 
  FileText, 
  Calendar, 
  TrendingUp, 
  DollarSign,
  Eye,
  MessageSquare,
  Star,
  ArrowUp,
  ArrowDown,
  Clock,
  Globe,
  Activity
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeTours: 0,
    blogPosts: 0,
    pendingMessages: 0,
    totalViews: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Simulate fetching real data with growth trends
    const mockStats = {
      totalBookings: 127,
      totalRevenue: 284950,
      activeTours: 6,
      blogPosts: 3,
      pendingMessages: 12,
      totalViews: 15420,
      monthlyGrowth: {
        bookings: 23.5,
        revenue: 18.2,
        views: 31.7,
        tours: 16.7
      },
      topTours: [
        { name: "Serengeti National Park Safari", bookings: 45, revenue: 98500 },
        { name: "Mount Kilimanjaro Trek", bookings: 32, revenue: 76800 },
        { name: "Zanzibar Beach Paradise", bookings: 28, revenue: 50400 },
        { name: "Ngorongoro Crater Adventure", bookings: 22, revenue: 59200 }
      ],
      weeklyBookings: [
        { day: 'Mon', bookings: 8 },
        { day: 'Tue', bookings: 12 },
        { day: 'Wed', bookings: 6 },
        { day: 'Thu', bookings: 15 },
        { day: 'Fri', bookings: 18 },
        { day: 'Sat', bookings: 25 },
        { day: 'Sun', bookings: 20 }
      ]
    };

    setStats({
      ...mockStats,
      totalViews: 15420
    });

    const mockActivity = [
      {
        id: 1,
        type: 'booking',
        message: 'New booking for Serengeti Safari by John Smith',
        time: '2 minutes ago',
        icon: Calendar,
        color: 'text-green-600'
      },
      {
        id: 2,
        type: 'message',
        message: 'Contact form submission from Sarah Johnson',
        time: '15 minutes ago',
        icon: MessageSquare,
        color: 'text-blue-600'
      },
      {
        id: 3,
        type: 'view',
        message: 'Blog post "Kilimanjaro Guide" reached 500 views',
        time: '1 hour ago',
        icon: Eye,
        color: 'text-purple-600'
      },
      {
        id: 4,
        type: 'booking',
        message: 'Booking cancelled for Zanzibar Beach tour',
        time: '2 hours ago',
        icon: Calendar,
        color: 'text-red-600'
      },
      {
        id: 5,
        type: 'system',
        message: 'Daily backup completed successfully',
        time: '3 hours ago',
        icon: Activity,
        color: 'text-gray-600'
      }
    ];

    // Simulate loading delay
    setTimeout(() => {
      setStats(mockStats);
      setRecentActivity(mockActivity);
    }, 500);
  }, []);

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      subtitle: 'This month',
      icon: Calendar,
      color: 'bg-blue-500',
      trend: { value: stats.monthlyGrowth?.bookings || 23.5, direction: 'up' },
      prefix: ''
    },
    {
      title: 'Total Revenue',
      value: stats.totalRevenue,
      subtitle: 'This month',
      icon: DollarSign,
      color: 'bg-green-500',
      trend: { value: stats.monthlyGrowth?.revenue || 18.2, direction: 'up' },
      prefix: '$'
    },
    {
      title: 'Active Tours',
      value: stats.activeTours,
      subtitle: 'Published',
      icon: MapPin,
      color: 'bg-purple-500',
      trend: { value: stats.monthlyGrowth?.tours || 16.7, direction: 'up' },
      prefix: ''
    },
    {
      title: 'Total Views',
      value: stats.totalViews,
      subtitle: 'This month',
      icon: Eye,
      color: 'bg-orange-500',
      trend: { value: stats.monthlyGrowth?.views || 31.7, direction: 'up' },
      prefix: ''
    },
    {
      title: 'Blog Posts',
      value: stats.blogPosts,
      subtitle: 'Published',
      icon: FileText,
      color: 'bg-indigo-500',
      trend: { value: 8.3, direction: 'up' },
      prefix: ''
    },
    {
      title: 'Pending Messages',
      value: stats.pendingMessages,
      subtitle: 'Awaiting response',
      icon: MessageSquare,
      color: 'bg-red-500',
      trend: { value: 4.2, direction: 'down' },
      prefix: ''
    }
  ];

  const formatValue = (value, prefix = '') => {
    if (prefix === '$') {
      return `$${value.toLocaleString()}`;
    }
    return value.toLocaleString();
  };

  const quickActions = [
    { label: 'Add New Tour', path: '/admin/tours', color: 'bg-blue-600', icon: MapPin },
    { label: 'Write Blog Post', path: '/admin/blog', color: 'bg-green-600', icon: FileText },
    { label: 'View Bookings', path: '/admin/bookings', color: 'bg-purple-600', icon: Calendar },
    { label: 'Check Messages', path: '/admin/messages', color: 'bg-orange-600', icon: MessageSquare }
  ];



  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Admin!</h1>
            <p className="text-blue-100">
              Here's what's happening with SafariVista Adventures today.
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{new Date().getDate()}</div>
              <div className="text-sm text-blue-100">
                {new Date().toLocaleDateString('en-US', { month: 'short' })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const TrendIcon = card.trend.direction === 'up' ? ArrowUp : 
                           card.trend.direction === 'down' ? ArrowDown : null;
          
          return (
            <div key={index} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
                {TrendIcon && (
                  <div className={`flex items-center space-x-1 text-sm ${
                    card.trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendIcon size={16} />
                    <span className="font-medium">{card.trend.value}%</span>
                  </div>
                )}
              </div>
              
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-slate-600">{card.title}</h3>
                <p className="text-2xl font-bold text-slate-900">
                  {formatValue(card.value, card.prefix)}
                </p>
                <p className="text-xs text-slate-500">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Bookings Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
            <BarChart3 className="text-blue-600" size={20} />
            <span>Weekly Bookings</span>
          </h3>
          <div className="space-y-3">
            {stats.weeklyBookings?.map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-slate-600 w-12">{day.day}</span>
                <div className="flex-1 mx-4 bg-slate-200 rounded-full h-3 relative">
                  <div 
                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(day.bookings / 25) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-slate-900 w-8 text-right">{day.bookings}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Tours Performance */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
            <Star className="text-yellow-600" size={20} />
            <span>Top Performing Tours</span>
          </h3>
          <div className="space-y-4">
            {stats.topTours?.map((tour, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-slate-900 text-sm leading-tight">{tour.name}</h4>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                    #{index + 1}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-600">Bookings</p>
                    <p className="font-semibold text-slate-900">{tour.bookings}</p>
                  </div>
                  <div>
                    <p className="text-slate-600">Revenue</p>
                    <p className="font-semibold text-green-600">${tour.revenue.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
            <TrendingUp className="text-blue-600" size={20} />
            <span>Quick Actions</span>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => navigate(action.path)}
                  className={`${action.color} text-white rounded-lg p-4 hover:opacity-90 transition-opacity text-left group`}
                >
                  <Icon className="mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <p className="font-medium text-sm">{action.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
            <Activity className="text-green-600" size={20} />
            <span>Recent Activity</span>
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <Icon className={`${activity.color} mt-1`} size={16} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-900 font-medium">{activity.message}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Clock size={12} className="text-slate-400" />
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2 hover:bg-blue-50 rounded-lg transition-colors">
            View All Activity
          </button>
        </div>
      </div>

      {/* Revenue Analytics */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <DollarSign className="text-green-600" size={20} />
          <span>Revenue Analytics</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between mb-2">
              <div className="bg-green-500 p-2 rounded-lg">
                <DollarSign className="text-white" size={16} />
              </div>
              <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full font-medium">+18.2%</span>
            </div>
            <p className="text-2xl font-bold text-green-900">${stats.totalRevenue?.toLocaleString()}</p>
            <p className="text-sm text-green-700">Total Revenue</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <div className="bg-blue-500 p-2 rounded-lg">
                <BarChart3 className="text-white" size={16} />
              </div>
              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full font-medium">+12.5%</span>
            </div>
            <p className="text-2xl font-bold text-blue-900">${(stats.totalRevenue / stats.totalBookings || 0).toFixed(0)}</p>
            <p className="text-sm text-blue-700">Avg. Booking Value</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <div className="bg-purple-500 p-2 rounded-lg">
                <TrendingUp className="text-white" size={16} />
              </div>
              <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full font-medium">+24.8%</span>
            </div>
            <p className="text-2xl font-bold text-purple-900">${(stats.totalRevenue * 0.3).toFixed(0)}</p>
            <p className="text-sm text-purple-700">Monthly Target</p>
          </div>
          
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
            <div className="flex items-center justify-between mb-2">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Calendar className="text-white" size={16} />
              </div>
              <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full font-medium">85%</span>
            </div>
            <p className="text-2xl font-bold text-orange-900">{Math.round(stats.totalBookings * 0.85)}</p>
            <p className="text-sm text-orange-700">Completion Rate</p>
          </div>
        </div>
      </div>

      {/* Enhanced System Status & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
            <Globe className="text-indigo-600" size={20} />
            <span>System Health</span>
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="text-sm font-medium text-green-800">Website Status</p>
                  <p className="text-xs text-green-600">All systems operational</p>
                </div>
              </div>
              <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full font-medium">99.9%</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="text-sm font-medium text-blue-800">Booking System</p>
                  <p className="text-xs text-blue-600">Online and accepting</p>
                </div>
              </div>
              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full font-medium">100%</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="text-sm font-medium text-purple-800">Email Service</p>
                  <p className="text-xs text-purple-600">Connected and sending</p>
                </div>
              </div>
              <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full font-medium">98.7%</span>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
            <Activity className="text-red-600" size={20} />
            <span>Performance Metrics</span>
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Page Load Speed</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <span className="text-sm font-medium text-green-600">1.2s</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Server Response</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                </div>
                <span className="text-sm font-medium text-blue-600">180ms</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Database Query</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium text-purple-600">45ms</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">API Response</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
                <span className="text-sm font-medium text-orange-600">320ms</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Overall Performance Score</span>
              <span className="font-bold text-green-600 text-lg">89/100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;