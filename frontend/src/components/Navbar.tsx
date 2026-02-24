import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <div className="h-9 w-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold shadow-sm">
            HM
          </div>
          <div className="leading-tight text-left">
            <p className="font-semibold text-slate-900">Healthcare AI Cloud</p>
            <p className="text-[11px] text-slate-500">ML-powered symptom intelligence</p>
          </div>
        </button>
        {!isAuthPage && (
          <nav className="hidden sm:flex items-center gap-5 text-sm">
            <Link
              to="/dashboard"
              className="text-slate-600 hover:text-primary-600 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/analytics"
              className="text-slate-600 hover:text-primary-600 transition-colors"
            >
              Analytics
            </Link>
            <Link
              to="/hospital-finder"
              className="text-slate-600 hover:text-primary-600 transition-colors"
            >
              Hospital finder
            </Link>
            <Link
              to="/about"
              className="text-slate-600 hover:text-primary-600 transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-slate-600 hover:text-primary-600 transition-colors"
            >
              Contact
            </Link>
            {token ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center rounded-full border border-primary-600 px-3 py-1 text-xs font-medium text-primary-700 hover:bg-primary-50 transition-colors"
              >
                Sign in
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;

