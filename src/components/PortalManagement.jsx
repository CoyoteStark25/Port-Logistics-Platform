const PortalManagement = ({ onCancel }) => {
  return (
    <div className="fade-in-up">
      <div className="max-w-7xl mx-auto px-6 py-12">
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
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Portal Management</h2>
          <p className="text-gray-600">Manage your portal settings, staff, and operations</p>
        </div>

        {/* Portal Info Card */}
        <div className="card p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Ikeja Portal</h3>
              <p className="text-gray-600">Portal ID: PORT-IKJ-001</p>
            </div>
            <button className="btn-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
              Edit Details
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Operating Hours</label>
              <p className="font-semibold text-gray-900">8:00 AM - 8:00 PM</p>
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Storage Capacity</label>
              <p className="font-semibold text-gray-900">250 packages</p>
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Current Occupancy</label>
              <p className="font-semibold text-gray-900">68% (170/250)</p>
            </div>
          </div>
        </div>

        {/* Staff Management */}
        <div className="card p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Staff Members</h3>
            <button className="btn-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Add Staff
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left">
                  <th className="pb-3 font-semibold text-gray-600">Name</th>
                  <th className="pb-3 font-semibold text-gray-600">Role</th>
                  <th className="pb-3 font-semibold text-gray-600">Phone</th>
                  <th className="pb-3 font-semibold text-gray-600">Status</th>
                  <th className="pb-3 font-semibold text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold">
                        AO
                      </div>
                      <span className="font-medium">Adebayo Oluwaseun</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-600">Manager</td>
                  <td className="py-4 text-gray-600">+234 801 234 5678</td>
                  <td className="py-4">
                    <span className="badge badge-success">Active</span>
                  </td>
                  <td className="py-4">
                    <button className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm transition-colors">
                      Edit
                    </button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-semibold">
                        FI
                      </div>
                      <span className="font-medium">Funmi Ibrahim</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-600">Attendant</td>
                  <td className="py-4 text-gray-600">+234 803 456 7890</td>
                  <td className="py-4">
                    <span className="badge badge-success">Active</span>
                  </td>
                  <td className="py-4">
                    <button className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm transition-colors">
                      Edit
                    </button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 font-semibold">
                        TN
                      </div>
                      <span className="font-medium">Tunde Nnamdi</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-600">Attendant</td>
                  <td className="py-4 text-gray-600">+234 805 678 9012</td>
                  <td className="py-4">
                    <span className="badge badge-warning">On Leave</span>
                  </td>
                  <td className="py-4">
                    <button className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm transition-colors">
                      Edit
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Settings & Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Portal Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900">Accept New Packages</h4>
                  <p className="text-sm text-gray-500">Allow couriers to drop off packages</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900">SMS Notifications</h4>
                  <p className="text-sm text-gray-500">Send SMS to recipients on arrival</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900">24/7 Operation</h4>
                  <p className="text-sm text-gray-500">Keep portal open all day</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity Log</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Package Released</p>
                  <p className="text-xs text-gray-500">PORT-2024-1220 collected by Chidi Okonkwo</p>
                  <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">New Delivery</p>
                  <p className="text-xs text-gray-500">3 packages from Courier John</p>
                  <p className="text-xs text-gray-400 mt-1">4 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Staff Update</p>
                  <p className="text-xs text-gray-500">Tunde Nnamdi marked on leave</p>
                  <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Settings Changed</p>
                  <p className="text-xs text-gray-500">SMS notifications enabled</p>
                  <p className="text-xs text-gray-400 mt-1">2 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalManagement;