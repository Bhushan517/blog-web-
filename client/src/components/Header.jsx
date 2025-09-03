import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/70 backdrop-blur supports-[backdrop-filter]:backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-sm ring-1 ring-primary-600/20 transition-transform duration-200 group-hover:scale-105">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-gray-900">BlogPlatform</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`relative text-sm font-medium transition-colors duration-200 ${
                isActive('/') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              <span className="after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary-600 after:transition-all after:duration-200 after:w-0 hover:after:w-full ${
                isActive('/') ? 'after:w-full' : ''
              }">Home</span>
            </Link>
            {user && (
              <Link
                to="/create"
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  isActive('/create') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                <span className="after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary-600 after:transition-all after:duration-200 after:w-0 hover:after:w-full ${
                  isActive('/create') ? 'after:w-full' : ''
                }">Write</span>
              </Link>
            )}
          </nav>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  to={`/profile/${user.username}`}
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <img
                    src={user.profilePic}
                    alt={user.username}
                    className="w-8 h-8 rounded-full ring-2 ring-white shadow-sm"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${user.username}&background=random&color=fff&size=32`;
                    }}
                  />
                  <span className="text-sm font-medium">{user.username}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline text-sm hover:-translate-y-0.5 transition-transform duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="btn btn-outline text-sm hover:-translate-y-0.5 transition-transform duration-200">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-primary text-sm hover:-translate-y-0.5 transition-transform duration-200">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg
              className={`h-6 w-6 transition-transform duration-200 ${menuOpen ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200/70 bg-white/90 backdrop-blur">
          <div className="px-4 py-3 space-y-2">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive('/') ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Home
            </Link>
            {user && (
              <Link
                to="/create"
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition ${
                  isActive('/create') ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Write
              </Link>
            )}

            <div className="pt-2 border-t border-gray-200/70 mt-2">
              {user ? (
                <div className="flex items-center justify-between">
                  <Link
                    to={`/profile/${user.username}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <img
                      src={user.profilePic}
                      alt={user.username}
                      className="w-8 h-8 rounded-full ring-2 ring-white"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${user.username}&background=random&color=fff&size=32`;
                      }}
                    />
                    <span className="text-sm font-medium">{user.username}</span>
                  </Link>
                  <button
                    onClick={() => { setMenuOpen(false); handleLogout(); }}
                    className="px-3 py-2 rounded-md text-sm font-medium bg-gray-100 hover:bg-gray-200 transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium bg-gray-100 hover:bg-gray-200 transition">
                    Login
                  </Link>
                  <Link to="/signup" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 transition">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
