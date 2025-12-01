import { useState } from 'react';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Notification from './components/Notification';
import ClientDashboard from './components/ClientDashboard';
import SendPackage from './components/SendPackage';
import TrackPackage from './components/TrackPackage';
import PortalDashboard from './components/PortalDashboard';
import PortalManagement from './components/PortalManagement';
import CourierDashboard from './components/CourierDashboard';
import MyDeliveries from './components/MyDeliveries';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState(null);
  const [currentSection, setCurrentSection] = useState('dashboard');
  const [authView, setAuthView] = useState('signin'); // 'signin' or 'signup'

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSignIn = (role) => {
    setUser(role);
    // Set appropriate initial section based on role
    if (role === 'portal') {
      setCurrentSection('portal');
    } else if (role === 'courier') {
      setCurrentSection('courier');
    } else {
      setCurrentSection('dashboard');
    }
    showNotification(`Welcome! You've signed in as ${role}`, 'success');
  };

  const handleSignUp = (role) => {
    setUser(role);
    setAuthView('signin');
    // Set appropriate initial section based on role
    if (role === 'portal') {
      setCurrentSection('portal');
    } else if (role === 'courier') {
      setCurrentSection('courier');
    } else {
      setCurrentSection('dashboard');
    }
    showNotification(`Account created successfully! Welcome aboard!`, 'success');
  };

  const handleSignOut = () => {
    setUser(null);
    setCurrentSection('dashboard');
    setAuthView('signin');
  };

  const handleNavigate = (section) => {
    setCurrentSection(section);
  };

  const handleOpenSendPackage = () => {
    setCurrentSection('send-package');
  };

  const handleSubmitPackage = (trackingId) => {
    showNotification(`Package sent successfully! Tracking ID: ${trackingId}`, 'success');
    setCurrentSection('dashboard');
  };

  if (!user) {
    return (
      <>
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
        {authView === 'signin' ? (
          <SignIn 
            onSignIn={handleSignIn} 
            onNavigateToSignUp={() => setAuthView('signup')}
          />
        ) : (
          <SignUp 
            onSignUp={handleSignUp}
            onBackToSignIn={() => setAuthView('signin')}
          />
        )}
      </>
    );
  }

  return (
    <>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      
      <Navbar 
        currentUser={{ role: user }} 
        onNavigate={handleNavigate} 
        onSignOut={handleSignOut}
        showNotification={showNotification}
      />

      <div className="min-h-screen">
        {/* Client Routes */}
        {user === 'client' && currentSection === 'dashboard' && (
          <ClientDashboard 
            onNavigate={handleNavigate} 
            onOpenSendPackage={handleOpenSendPackage}
            showNotification={showNotification}
          />
        )}

        {user === 'client' && currentSection === 'send-package' && (
          <SendPackage 
            onSubmit={handleSubmitPackage}
            onCancel={() => setCurrentSection('dashboard')}
          />
        )}

        {user === 'client' && currentSection === 'tracking' && (
          <TrackPackage 
            onCancel={() => setCurrentSection('dashboard')}
          />
        )}

        {/* Portal Routes */}
        {user === 'portal' && currentSection === 'portal' && (
          <PortalDashboard />
        )}

        {user === 'portal' && currentSection === 'portal-management' && (
          <PortalManagement 
            onCancel={() => setCurrentSection('portal')}
          />
        )}

        {/* Courier Routes */}
        {user === 'courier' && currentSection === 'courier' && (
          <CourierDashboard showNotification={showNotification} />
        )}

        {user === 'courier' && currentSection === 'my-deliveries' && (
          <MyDeliveries 
            onCancel={() => setCurrentSection('courier')}
          />
        )}
      </div>

      <Footer />
    </>
  );
}

export default App;