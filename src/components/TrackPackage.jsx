import { useState } from 'react';

const TrackPackage = ({ onCancel }) => {
  const [trackingId, setTrackingId] = useState('');
  const [packageData, setPackageData] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  // Mock package data - in real app, this would come from an API
  const mockPackages = {
    'PORT-2024-1234': {
      trackingId: 'PORT-2024-1234',
      status: 'in-transit',
      currentLocation: 'Yaba Central Portal',
      destination: 'Ikeja Portal',
      sender: 'John Doe',
      recipient: 'Jane Smith',
      recipientPhone: '+234 801 234 5678',
      packageSize: 'Medium (2-5kg)',
      estimatedDelivery: '2 hours',
      timeline: [
        { status: 'Package Created', time: '10:30 AM', date: 'Dec 1, 2024', completed: true },
        { status: 'Picked up by Courier', time: '11:15 AM', date: 'Dec 1, 2024', completed: true },
        { status: 'In Transit', time: '12:00 PM', date: 'Dec 1, 2024', completed: true, active: true },
        { status: 'Out for Delivery', time: 'Pending', date: 'Dec 1, 2024', completed: false },
        { status: 'Delivered', time: 'Pending', date: 'Dec 1, 2024', completed: false }
      ]
    },
    'PORT-2024-5678': {
      trackingId: 'PORT-2024-5678',
      status: 'delivered',
      currentLocation: 'Lekki Portal',
      destination: 'Lekki Portal',
      sender: 'Mary Johnson',
      recipient: 'David Brown',
      recipientPhone: '+234 802 345 6789',
      packageSize: 'Small (up to 2kg)',
      estimatedDelivery: 'Delivered',
      timeline: [
        { status: 'Package Created', time: '9:00 AM', date: 'Nov 30, 2024', completed: true },
        { status: 'Picked up by Courier', time: '9:45 AM', date: 'Nov 30, 2024', completed: true },
        { status: 'In Transit', time: '10:30 AM', date: 'Nov 30, 2024', completed: true },
        { status: 'Out for Delivery', time: '2:15 PM', date: 'Nov 30, 2024', completed: true },
        { status: 'Delivered', time: '3:30 PM', date: 'Nov 30, 2024', completed: true, active: true }
      ]
    },
    'PORT-2024-9999': {
      trackingId: 'PORT-2024-9999',
      status: 'pending',
      currentLocation: 'Ajah Porters',
      destination: 'Victoria Island Hub',
      sender: 'Sarah Lee',
      recipient: 'Michael Chen',
      recipientPhone: '+234 803 456 7890',
      packageSize: 'Large (5-10kg)',
      estimatedDelivery: '4 hours',
      timeline: [
        { status: 'Package Created', time: '1:00 PM', date: 'Dec 1, 2024', completed: true, active: true },
        { status: 'Picked up by Courier', time: 'Pending', date: 'Dec 1, 2024', completed: false },
        { status: 'In Transit', time: 'Pending', date: 'Dec 1, 2024', completed: false },
        { status: 'Out for Delivery', time: 'Pending', date: 'Dec 1, 2024', completed: false },
        { status: 'Delivered', time: 'Pending', date: 'Dec 1, 2024', completed: false }
      ]
    }
  };

  const handleTrack = (e) => {
    e.preventDefault();
    setError('');
    setIsSearching(true);

    // Simulate API call
    setTimeout(() => {
      const foundPackage = mockPackages[trackingId.toUpperCase()];
      
      if (foundPackage) {
        setPackageData(foundPackage);
        setError('');
      } else {
        setPackageData(null);
        setError('Package not found. Please check your tracking ID and try again.');
      }
      setIsSearching(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'in-transit':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-amber-600 bg-amber-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'delivered':
        return 'Delivered';
      case 'in-transit':
        return 'In Transit';
      case 'pending':
        return 'Pending Pickup';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="fade-in-up px-6 py-12 max-w-6xl mx-auto">
      <div className="mb-8">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Dashboard
        </button>
        <h2 className="text-4xl font-bold text-gray-900">Track Your Package</h2>
        <p className="text-gray-600 mt-2">Enter your tracking ID to see real-time package status</p>
      </div>

      {/* Search Form */}
      <div className="card p-8 mb-8">
        <form onSubmit={handleTrack} className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter tracking ID (e.g., PORT-2024-1234)"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSearching}
          >
            {isSearching ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                Tracking...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                Track Package
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
            </svg>
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Quick Sample IDs */}
        <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
          <p className="text-sm text-indigo-900 font-semibold mb-2">Try these sample tracking IDs:</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTrackingId('PORT-2024-1234')}
              className="text-xs px-3 py-1 bg-white text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
            >
              PORT-2024-1234
            </button>
            <button
              type="button"
              onClick={() => setTrackingId('PORT-2024-5678')}
              className="text-xs px-3 py-1 bg-white text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
            >
              PORT-2024-5678
            </button>
            <button
              type="button"
              onClick={() => setTrackingId('PORT-2024-9999')}
              className="text-xs px-3 py-1 bg-white text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
            >
              PORT-2024-9999
            </button>
          </div>
        </div>
      </div>

      {/* Package Details */}
      {packageData && (
        <div className="space-y-6">
          {/* Status Overview */}
          <div className="card p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Package Details</h3>
                <p className="text-gray-600">Tracking ID: <span className="font-semibold">{packageData.trackingId}</span></p>
              </div>
              <span className={`badge ${getStatusColor(packageData.status)} px-4 py-2`}>
                {getStatusText(packageData.status)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Current Location</p>
                  <p className="font-semibold text-gray-900">{packageData.currentLocation}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Destination</p>
                  <p className="font-semibold text-gray-900">{packageData.destination}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Package Size</p>
                  <p className="font-semibold text-gray-900">{packageData.packageSize}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Sender</p>
                  <p className="font-semibold text-gray-900">{packageData.sender}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Recipient</p>
                  <p className="font-semibold text-gray-900">{packageData.recipient}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                  <p className="font-semibold text-indigo-600">{packageData.estimatedDelivery}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="card p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Tracking History</h3>
            
            <div className="relative">
              {packageData.timeline.map((item, index) => (
                <div key={index} className="flex gap-4 pb-8 last:pb-0">
                  {/* Timeline dot and line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      item.completed 
                        ? item.active 
                          ? 'bg-indigo-600' 
                          : 'bg-green-600'
                        : 'bg-gray-300'
                    }`}>
                      {item.completed ? (
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-white"></div>
                      )}
                    </div>
                    {index !== packageData.timeline.length - 1 && (
                      <div className={`w-0.5 h-full flex-1 ${
                        item.completed ? 'bg-green-600' : 'bg-gray-300'
                      }`}></div>
                    )}
                  </div>

                  {/* Timeline content */}
                  <div className="flex-1 pb-8">
                    <h4 className={`font-bold mb-1 ${
                      item.active ? 'text-indigo-600' : item.completed ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {item.status}
                    </h4>
                    <p className={`text-sm ${
                      item.completed ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {item.time} • {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="card p-6 bg-gradient-to-r from-indigo-50 to-purple-50">
            <div className="flex items-center gap-4">
              <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">Need Help?</h4>
                <p className="text-sm text-gray-600">Contact our support team for assistance with your package</p>
              </div>
              <button className="btn-secondary">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackPackage;