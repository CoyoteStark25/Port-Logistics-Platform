import { useState } from 'react';

const ClientDashboard = ({ onNavigate, onOpenSendPackage }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const portals = [
    {
      id: 1,
      name: 'Ikeja Portal',
      distance: '0.9km',
      hours: '8am - 8pm',
      rating: 4.8,
      status: 'open',
      description: 'Reliable and secure portal for fast deliveries. Large storage capacity.',
      icon: 'indigo'
    },
    {
      id: 2,
      name: 'Ajah Porters',
      distance: '2.1km',
      hours: '9am - 6pm',
      rating: 4.2,
      status: 'busy',
      description: 'Small shop with limited storage but fast processing times.',
      icon: 'amber'
    },
    {
      id: 3,
      name: 'Yaba Central Portal',
      distance: '3.3km',
      hours: '24/7',
      rating: 4.9,
      status: '24/7',
      description: 'Always open with excellent service for late-night pickups.',
      icon: 'green'
    }
  ];

  const showPortalDetails = (portal) => {
    alert(`
Portal: ${portal.name}
Distance: ${portal.distance}
Hours: ${portal.hours}
Rating: ${portal.rating}/5.0

Features:
• Secure storage
• 24/7 CCTV monitoring
• Climate controlled
• Package insurance available
    `);
  };

  return (
    <div className="fade-in-up">
      {/* Hero Section */}
      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold mb-6">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              Smart Delivery Network
            </div>
            <h2 className="text-5xl font-bold text-gray-900 leading-tight mb-4">
              Find Nearby Portals Easily
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Search for verified delivery portals around your location and send packages in minutes.
            </p>
            <div className="flex gap-4">
              <button onClick={onOpenSendPackage} className="btn-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                </svg>
                Send Package
              </button>
              <button onClick={() => onNavigate('tracking')} className="btn-secondary">
                Track Package
              </button>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="h-80 map-placeholder relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <p className="font-semibold text-lg">Interactive Map</p>
                  <p className="text-sm opacity-90">Showing nearby portals</p>
                </div>
              </div>
              {/* Portal markers */}
              <div className="absolute top-1/4 left-1/3 portal-marker">
                <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                </svg>
              </div>
              <div className="absolute top-1/2 right-1/4 portal-marker">
                <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Portals */}
      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl font-bold text-gray-900">Nearby Portals</h3>
          <input
            type="text"
            placeholder="Search portals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 px-4 py-2 border-2 border-gray-200 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portals.map((portal) => (
            <div key={portal.id} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 bg-${portal.icon}-100 rounded-xl flex items-center justify-center`}>
                  <svg className={`w-7 h-7 text-${portal.icon}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                </div>
                <span className={`badge ${portal.status === 'open' ? 'badge-success' : portal.status === 'busy' ? 'badge-warning' : 'badge-info'}`}>
                  {portal.status === 'open' ? 'Open' : portal.status === 'busy' ? 'Busy' : '24/7'}
                </span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{portal.name}</h4>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  {portal.distance}
                </span>
                <span>{portal.hours}</span>
              </div>
              <div className="rating mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(portal.rating) ? '' : 'opacity-30'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
                <span className="ml-1 text-gray-600 font-semibold">{portal.rating}</span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{portal.description}</p>
              <button
                onClick={() => showPortalDetails(portal)}
                className="w-full py-2 bg-indigo-50 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-100 transition-colors"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ClientDashboard;