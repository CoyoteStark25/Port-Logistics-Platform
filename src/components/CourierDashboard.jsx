import { useState } from 'react';
const CourierDashboard = ({ showNotification }) => {
  const navigateToLocation = (destination) => {
    showNotification(`Opening navigation to ${destination}`, 'info');
    setTimeout(() => {
      showNotification('Navigation started!', 'success');
    }, 1500);
  };

  const scanPackage = () => {
    showNotification('Opening camera for QR scan...', 'info');
    setTimeout(() => {
      const scanResult = 'PORT-2024-' + Math.floor(Math.random() * 9000 + 1000);
      showNotification(`Package scanned: ${scanResult}`, 'success');
    }, 2000);
  };

  return (
    <div className="fade-in-up">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Courier Dashboard</h2>
            <p className="text-gray-600">Hello, Emeka Okonkwo</p>
          </div>
          <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full pulse"></div>
            <span className="font-semibold">Active</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="stat-card primary">
            <p className="text-sm text-gray-500 mb-2">Today's Deliveries</p>
            <p className="text-3xl font-bold text-gray-900">8</p>
            <p className="text-sm text-gray-500 mt-2">5 completed, 3 pending</p>
          </div>
          <div className="stat-card success">
            <p className="text-sm text-gray-500 mb-2">Weekly Earnings</p>
            <p className="text-3xl font-bold text-gray-900">₦14,200</p>
            <p className="text-sm text-green-600 mt-2">↑ ₦2,400 from last week</p>
          </div>
          <div className="stat-card accent">
            <p className="text-sm text-gray-500 mb-2">Rating</p>
            <div className="flex items-center gap-2">
              <p className="text-3xl font-bold text-gray-900">4.8</p>
              <div className="rating">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">From 156 deliveries</p>
          </div>
        </div>

        {/* Assigned Tasks */}
        <div className="card p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Assigned Tasks</h3>
            <span className="badge badge-warning">3 Active</span>
          </div>

          <div className="space-y-4">
            <div className="p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Warehouse A → Yaba Central Portal</h4>
                  <p className="text-sm text-gray-600">3 packages • 5.2 km</p>
                </div>
                <span className="badge badge-info">In Transit</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigateToLocation('Yaba Central Portal')}
                  className="btn-primary flex-1"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
                  </svg>
                  Navigate
                </button>
                <button onClick={scanPackage} className="btn-secondary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>
                  </svg>
                  Scan QR
                </button>
              </div>
            </div>

            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Ikeja Kiosk → Ajah Porters</h4>
                  <p className="text-sm text-gray-600">2 packages • 8.7 km</p>
                </div>
                <span className="badge badge-warning">Pickup Pending</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigateToLocation('Ajah Porters')}
                  className="btn-primary flex-1"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
                  </svg>
                  Navigate
                </button>
                <button onClick={scanPackage} className="btn-secondary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>
                  </svg>
                  Scan QR
                </button>
              </div>
            </div>

            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 opacity-60">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Victoria Island Hub → Lekki Portal</h4>
                  <p className="text-sm text-gray-600">1 package • 12.3 km</p>
                </div>
                <span className="badge badge-success">Completed</span>
              </div>
              <p className="text-sm text-gray-500">Delivered at 11:42 AM</p>
            </div>
          </div>
        </div>

        {/* Earnings Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Earnings Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Base Deliveries (8)</span>
                <span className="font-semibold text-gray-900">₦8,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Distance Bonus</span>
                <span className="font-semibold text-gray-900">₦3,200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Peak Time Bonus</span>
                <span className="font-semibold text-gray-900">₦1,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tips</span>
                <span className="font-semibold text-gray-900">₦1,500</span>
              </div>
              <div className="border-t pt-3 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total This Week</span>
                <span className="font-bold text-2xl text-indigo-600">₦14,200</span>
              </div>
            </div>
            <button className="btn-primary w-full mt-6">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
              </svg>
              Withdraw Earnings
            </button>
          </div>

          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Performance Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">On-Time Delivery</span>
                  <span className="font-semibold">96%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Customer Rating</span>
                  <span className="font-semibold">4.8/5.0</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Completion Rate</span>
                  <span className="font-semibold">98%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-indigo-600 font-semibold">⭐ Keep up the great work! You're in the top 10% of couriers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourierDashboard;