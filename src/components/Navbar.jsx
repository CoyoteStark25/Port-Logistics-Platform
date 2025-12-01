import { useState, useEffect, useRef } from 'react';

const Navbar = ({ currentUser, onNavigate, onSignOut, showNotification }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const getUserInfo = () => {
    const userInfo = {
      client: { name: 'Chioma Adeyemi', initials: 'CA', label: 'Client' },
      portal: { name: 'Ikeja Portal', initials: 'IP', label: 'Portal Owner' },
      courier: { name: 'Emeka Okonkwo', initials: 'EO', label: 'Courier' }
    };
    return userInfo[currentUser.role] || { name: 'User', initials: 'U', label: 'User' };
  };

  const getNavigationLinks = () => {
    const navLinks = {
      client: [
        { label: 'Home', section: 'dashboard' },
        { label: 'Track Package', section: 'tracking' },
        { label: 'Send Package', action: 'send' }
      ],
      portal: [
        { label: 'Dashboard', section: 'portal' },
        { label: 'Portal Management', section: 'portal-management' }
      ],
      courier: [
        { label: 'Dashboard', section: 'courier' },
        { label: 'My Deliveries', section: 'my-deliveries' }
      ]
    };
    return navLinks[currentUser.role] || [];
  };

  const userInfo = getUserInfo();
  const navLinks = getNavigationLinks();

  const handleSignOut = () => {
    showNotification('You have been signed out', 'info');
    setTimeout(() => onSignOut(), 500);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center text-white font-bold text-xl">
            P
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Port</h1>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            link.action === 'send' ? (
              <button
                key={index}
                onClick={() => onNavigate('send-package')}
                className="font-medium text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {link.label}
              </button>
            ) : (
              <button
                key={index}
                onClick={() => onNavigate(link.section)}
                className="font-medium text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {link.label}
              </button>
            )
          ))}
        </div>

        <div className="flex items-center gap-3 relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 hover:bg-gray-50 rounded-xl px-3 py-2 transition-all"
          >
            <span className="font-semibold text-gray-900 hidden md:block">
              {userInfo.name}
            </span>
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold">
              {userInfo.initials}
            </div>
          </button>
          
          <div className={`profile-dropdown ${showDropdown ? 'active' : ''}`}>
            <div className="profile-dropdown-item cursor-default">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              <div>
                <div className="font-semibold text-sm">{userInfo.name}</div>
                <div className="text-xs text-gray-500">{userInfo.label}</div>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="profile-dropdown-item w-full text-left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              <span className="font-semibold">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;