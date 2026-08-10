import { Link, Outlet } from 'react-router-dom';
import { getStoredUser, clearStoredUser } from '../app/utils/storage';
import { useState } from 'react';
import '../Styles/Layout.css';

export default function Layout() {
  const user = getStoredUser();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    clearStoredUser();
    window.location.href = '/';
  }

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <span className="logo-icon">✎</span>
            <span className="logo-text">WriteSpace</span>
          </Link>
          <nav className="header-nav">
            <Link to="/">Home</Link>
            <Link to="/write">Write</Link>
            <Link to="/posts">Posts</Link>
            {user ? (
              <div className="user-menu">
                <span className="user-name">{user.name}</span>
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-login">
                Login
              </Link>
            )}
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-nav">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/write" onClick={() => setMenuOpen(false)}>Write</Link>
            <Link to="/posts" onClick={() => setMenuOpen(false)}>Posts</Link>
            {user ? (
              <>
                <span className="user-name">{user.name}</span>
                <button onClick={() => { handleLogout(); setMenuOpen(false); }}>Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            )}
          </div>
        )}
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>WriteSpace — A place to write and share your thoughts</p>
      </footer>
    </div>
  );
}