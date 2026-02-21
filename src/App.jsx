import { useState, createContext, useContext } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Calendar, PlusCircle, MessageCircle, User, Compass, Globe } from 'lucide-react';
import Discovery from './pages/Discovery';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
import Profile from './pages/Profile';
import OrganizerDashboard from './pages/OrganizerDashboard';
import Chat from './pages/Chat';
import Conversation from './pages/Conversation';
import './App.css';
import { translations } from './utils/translations';

// Create Language Context
export const LanguageContext = createContext();

export function useLanguage() {
  return useContext(LanguageContext);
}

function App() {
  const location = useLocation();
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => {
      if (prev === 'en') return 'ru';
      if (prev === 'ru') return 'kk';
      return 'en';
    });
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div className="app-container">

        {/* Language Switcher Button (Floating Top Right) */}
        <button
          onClick={toggleLanguage}
          className="glass"
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 2000,
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '12px'
          }}
        >
          {language.toUpperCase()}
        </button>

        <Routes>
          <Route path="/" element={<Discovery />} />
          <Route path="/discover" element={<Discovery />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/create" element={<CreateEvent />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/organizer" element={<OrganizerDashboard />} />
          <Route path="/messages" element={<Chat />} />
          <Route path="/messages/:id" element={<Conversation />} />
        </Routes>

        {/* Floating Navigation Bar */}
        <nav className="glass floating-nav">
          <NavLink to="/" icon={<Home size={24} />} label={t.home} active={location.pathname === '/'} />
          <NavLink to="/discover" icon={<Compass size={24} />} label={t.discover} active={location.pathname === '/discover'} />
          {/* Central Create Button */}
          <Link to="/create" className="nav-create-btn">
            <div className="create-icon-wrapper">
              <PlusCircle size={32} color="#fff" />
            </div>
          </Link>
          <NavLink to="/messages" icon={<MessageCircle size={24} />} label={t.chat} active={location.pathname === '/messages'} />
          <NavLink to="/profile" icon={<User size={24} />} label={t.profile} active={location.pathname === '/profile'} />
        </nav>
      </div>
    </LanguageContext.Provider>
  );
}

function NavLink({ to, icon, label, active }) {
  return (
    <Link to={to} className={`nav-item ${active ? 'active' : ''}`}>
      <div className="nav-icon">{icon}</div>
      <span className="nav-label" style={{ fontSize: '10px' }}>{label}</span>
    </Link>
  );
}

export default App;
