import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-xl backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center space-x-2 text-xl font-bold hover:text-blue-200 transition-colors">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">₹</span>
            </div>
            <span>Expense Tracker</span>
          </Link>
          
          {user && (
            <div className="flex items-center space-x-6">
              <Link 
                to="/dashboard" 
                className="px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 font-medium"
              >
                📊 Dashboard
              </Link>
              <Link 
                to="/reports" 
                className="px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 font-medium"
              >
                📈 Reports
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <span className="text-blue-100 hidden md:block">Welcome, {user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;