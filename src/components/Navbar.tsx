import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Ticket, LogIn, UserPlus, LogOut, Home , Lock, MessageCircleIcon} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import NotificationBell from './NotificationBell';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = isAuthenticated
    ? user?.role === 'admin'
      ? [
          { label: 'Home', path: '/', icon: Home },
          { label: 'Admin Dashboard', path: '/admin', icon: Calendar },
          { label: 'Contact', path: '/contact', icon: MessageCircleIcon },
          { label: 'Terms and Conditions', path: '/terms', icon: Lock },
        ]
      : user?.role === 'staff'
      ? [
          { label: 'Home', path: '/', icon: Home },
          { label: 'Staff Dashboard', path: '/staff', icon: Calendar },
          { label: 'Contact', path: '/contact', icon: MessageCircleIcon },
        ]
      : [
          { label: 'Home', path: '/', icon: Home },
          { label: 'Dashboard', path: '/dashboard', icon: Calendar },
          { label: 'Contact', path: '/contact', icon: MessageCircleIcon },
          { label: 'Terms and Conditions', path: '/terms', icon: Lock },
        ]
    : [
        { label: 'Home', path: '/', icon: Home },
        { label: 'Login', path: '/login', icon: LogIn },
        { label: 'Sign Up', path: '/signup', icon: UserPlus },
        { label: 'Contact', path: '/contact', icon: MessageCircleIcon },
        { label: 'Terms and Conditions', path: '/terms', icon: Lock },
      ];

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Calendar className="h-8 w-8 text-purple-600" />
            <span className="font-bold text-xl text-purple-900">Campus Maintenance</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-purple-100 text-purple-900'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-900'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            {isAuthenticated && (
              <>
                <NotificationBell />
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-600 hover:bg-purple-50 hover:text-purple-900 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                      isActive
                        ? 'bg-purple-100 text-purple-900'
                        : 'text-gray-600 hover:bg-purple-50 hover:text-purple-900'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              {isAuthenticated && (
                <>
                  <NotificationBell />
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-gray-600 hover:bg-purple-50 hover:text-purple-900 transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}