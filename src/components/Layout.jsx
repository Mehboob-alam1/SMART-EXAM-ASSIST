import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Home, FileText, Settings } from 'lucide-react';
import { logout } from '../firebase/auth';
import { useAuth } from '../context/AuthContext';

export const Layout = ({ children }) => {
  const navigate = useNavigate();
  const { userData, isAdmin } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to={isAdmin ? "/admin-dashboard" : "/dashboard"} className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-primary-600" />
                <span className="text-xl font-bold text-gray-900">Smart Exam Assist</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-700">
                {isAdmin ? (
                  <span className="font-semibold">Admin</span>
                ) : (
                  <span>{userData?.name || userData?.regNo}</span>
                )}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

