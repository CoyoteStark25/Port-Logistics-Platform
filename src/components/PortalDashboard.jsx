
const PortalDashboard = () => {
  const releasePackage = (trackingId, recipient) => {
    if (window.confirm(`Confirm release of package ${trackingId} to ${recipient}?`)) {
      alert(`Package ${trackingId} released successfully!`);
    }
  };

  return (
    <div className="fade-in-up">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Portal Dashboard</h2>
            <p className="text-gray-600">Welcome back, Ikeja Portal</p>
          </div>
          <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full pulse"></div>
            <span className="font-semibold">Online</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="stat-card primary">
            <p className="text-sm text-gray-500 mb-2">Incoming Today</p>
            <p className="text-3xl font-bold text-gray-900">5</p>
            <p className="text-sm text-green-600 mt-2">↑ 2 from yesterday</p>
          </div>
          <div className="stat-card success">
            <p className="text-sm text-gray-500 mb-2">Ready for Pickup</p>
            <p className="text-3xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-500 mt-2">Awaiting collection</p>
          </div>
          <div className="stat-card accent">
            <p className="text-sm text-gray-500 mb-2">Collected Today</p>
            <p className="text-3xl font-bold text-gray-900">43</p>
            <p className="text-sm text-green-600 mt-2">↑ 15% this week</p>
          </div>
          <div className="stat-card primary">
            <p className="text-sm text-gray-500 mb-2">Today's Earnings</p>
            <p className="text-3xl font-bold text-gray-900">₦8,600</p>
            <p className="text-sm text-gray-500 mt-2">From 43 packages</p>
          </div>
        </div>

        {/* Incoming Deliveries */}
        <div className="card p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Incoming Deliveries</h3>
            <span className="badge badge-warning">5 En Route</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Courier: John Doe</h4>
                  <p className="text-sm text-gray-500">ETA 12:10 PM • 3 packages</p>
                  <div className="flex gap-2 mt-2">
                    <span className="badge badge-info text-xs">PORT-2024-1234</span>
                    <span className="badge badge-info text-xs">PORT-2024-1235</span>
                    <span className="badge badge-info text-xs">PORT-2024-1236</span>
                  </div>
                </div>
              </div>
              <button className="btn-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                View
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                  AM
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Courier: Aisha Mohammed</h4>
                  <p className="text-sm text-gray-500">ETA 1:00 PM • 2 packages</p>
                  <div className="flex gap-2 mt-2">
                    <span className="badge badge-info text-xs">PORT-2024-1237</span>
                    <span className="badge badge-info text-xs">PORT-2024-1238</span>
                  </div>
                </div>
              </div>
              <button className="btn-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                View
              </button>
            </div>
          </div>
        </div>

        {/* Ready for Pickup */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Ready for Pickup</h3>
            <input
              type="text"
              placeholder="Search by tracking ID..."
              className="w-64 px-4 py-2 border-2 border-gray-200 rounded-lg text-sm"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left">
                  <th className="pb-3 font-semibold text-gray-600">Tracking ID</th>
                  <th className="pb-3 font-semibold text-gray-600">Recipient</th>
                  <th className="pb-3 font-semibold text-gray-600">Arrived</th>
                  <th className="pb-3 font-semibold text-gray-600">Size</th>
                  <th className="pb-3 font-semibold text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-mono text-sm text-indigo-600">PORT-2024-1220</td>
                  <td className="py-4">Chidi Okonkwo</td>
                  <td className="py-4 text-sm text-gray-500">Nov 27, 3:45 PM</td>
                  <td className="py-4"><span className="badge badge-info">Medium</span></td>
                  <td className="py-4">
                    <button
                      onClick={() => releasePackage('PORT-2024-1220', 'Chidi Okonkwo')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
                    >
                      Release
                    </button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-mono text-sm text-indigo-600">PORT-2024-1215</td>
                  <td className="py-4">Amina Bello</td>
                  <td className="py-4 text-sm text-gray-500">Nov 27, 2:20 PM</td>
                  <td className="py-4"><span className="badge badge-success">Small</span></td>
                  <td className="py-4">
                    <button
                      onClick={() => releasePackage('PORT-2024-1215', 'Amina Bello')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
                    >
                      Release
                    </button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 font-mono text-sm text-indigo-600">PORT-2024-1209</td>
                  <td className="py-4">Tunde Adeyemi</td>
                  <td className="py-4 text-sm text-gray-500">Nov 27, 11:30 AM</td>
                  <td className="py-4"><span className="badge badge-warning">Large</span></td>
                  <td className="py-4">
                    <button
                      onClick={() => releasePackage('PORT-2024-1209', 'Tunde Adeyemi')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
                    >
                      Release
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalDashboard;