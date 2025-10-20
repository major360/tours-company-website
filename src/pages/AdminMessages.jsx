import React from 'react';
import { MessageSquare, Mail, Phone, User, Clock, Star, Reply, Archive, Trash2 } from 'lucide-react';

const AdminMessages = () => {
  const messages = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      subject: "Inquiry about Serengeti Safari",
      message: "Hi, I'm planning a trip to Tanzania with my family of 4. Could you provide more details about the Serengeti National Park Safari package? We're interested in the 5-day option.",
      date: "2025-01-20",
      time: "10:30 AM",
      status: "unread",
      priority: "high"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 987-6543",
      subject: "Kilimanjaro Trek Equipment List",
      message: "Hello, I've booked the Machame route trek for March. Could you send me a detailed equipment list? Also, do you provide any gear rental services?",
      date: "2025-01-19",
      time: "2:15 PM",
      status: "read",
      priority: "medium"
    },
    {
      id: 3,
      name: "Mike Davis",
      email: "mike.davis@email.com",
      phone: "+1 (555) 456-7890",
      subject: "Wedding Photography in Zanzibar",
      message: "We're planning our honeymoon in Zanzibar and would love to have professional photos taken. Do you offer photography services or can you recommend someone?",
      date: "2025-01-18",
      time: "4:45 PM",
      status: "replied",
      priority: "low"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'unread':
        return 'bg-red-100 text-red-800';
      case 'read':
        return 'bg-yellow-100 text-yellow-800';
      case 'replied':
        return 'bg-green-100 text-green-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Messages & Inquiries</h1>
          <p className="text-slate-600">Manage customer messages and contact inquiries</p>
        </div>
        
        {/* Quick Stats */}
        <div className="flex space-x-4">
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200">
            <div className="text-xl font-bold text-red-600">1</div>
            <div className="text-xs text-slate-600">Unread</div>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200">
            <div className="text-xl font-bold text-yellow-600">1</div>
            <div className="text-xs text-slate-600">Pending</div>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200">
            <div className="text-xl font-bold text-green-600">1</div>
            <div className="text-xs text-slate-600">Replied</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <select className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors">
            <option>All Messages</option>
            <option>Unread</option>
            <option>Read</option>
            <option>Replied</option>
            <option>Archived</option>
          </select>
          <select className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors">
            <option>All Priority</option>
            <option>High Priority</option>
            <option>Medium Priority</option>
            <option>Low Priority</option>
          </select>
          <input
            type="date"
            className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              
              {/* Message Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{message.name}</h3>
                      <p className="text-sm text-slate-600">{message.subject}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(message.status)}`}>
                      {message.status.charAt(0).toUpperCase() + message.status.slice(1)}
                    </span>
                    <Star className={getPriorityColor(message.priority)} size={16} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="text-slate-400" size={16} />
                    <span className="text-slate-600">{message.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="text-slate-400" size={16} />
                    <span className="text-slate-600">{message.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="text-slate-400" size={16} />
                    <span className="text-slate-600">
                      {new Date(message.date).toLocaleDateString()} at {message.time}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-700 leading-relaxed">{message.message}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-2 min-w-[120px]">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center space-x-2">
                  <Reply size={14} />
                  <span>Reply</span>
                </button>
                <button className="border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors text-sm flex items-center space-x-2">
                  <Archive size={14} />
                  <span>Archive</span>
                </button>
                <button className="border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors text-sm flex items-center space-x-2">
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <MessageSquare className="mx-auto mb-4 text-blue-500" size={48} />
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Advanced Message Management Coming Soon</h3>
        <p className="text-blue-700">
          Full message management with email templates, automated responses, conversation threading, and CRM integration will be available in the next update.
        </p>
      </div>
    </div>
  );
};

export default AdminMessages;