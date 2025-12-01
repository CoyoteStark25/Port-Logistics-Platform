import { useState } from 'react';

const MyDeliveries = ({ onCancel }) => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const deliveries = [
    {
      id: 1,
      trackingId: 'PORT-2024-1234',
      route: 'Warehouse A → Yaba Central Portal',
      status: 'completed',
      date: 'Dec 1, 2024',
      time: '11:42 AM',
      distance: '5.2 km',
      earnings: '₦1,800',
      rating: 5,
      packages: 3
    },
    {
      id: 2,
      trackingId: 'PORT-2024-1235',
      route: 'Ikeja Portal → Lekki Hub',
      status: 'in-progress',
      date: 'Dec 1, 2024',
      time: '2:30 PM',
      distance: '12.3 km',
      earnings: '₦2,400',
      rating: null,
      packages: 2
    },
    {
      id: 3,
      trackingId: 'PORT-2024-1220',
      route: 'Victoria Island → Ajah Porters',
      status: 'completed',
      date: 'Nov 30, 2024',
      time: '4:15 PM',
      distance: '8.7 km',
      earnings: '₦2,100',
      rating: 5,
      packages: 1
    },
    {
      id: 4,
      trackingId: 'PORT-2024-1215',
      route: 'Surulere Hub → Ikeja Portal',
      status: 'completed',
      date: 'Nov 30, 2024',
      time: '10:20 AM',
      distance: '6.5 km',
      earnings: '₦1,900',
      rating: 4,
      packages: 2
    },
    {
      id: 5,
      trackingId: 'PORT-2024-1210',
      route: 'Yaba Central → VI Hub',
      status: 'cancelled',
      date: 'Nov 29, 2024',
      time: '3:00 PM',
      distance: '7.8 km',
      earnings: '₦0',
      rating: null,
      packages: 1
    },
    {
      id: 6,
      trackingId: 'PORT-2024-1205',
      route: 'Lekki Portal → Ajah Porters',
      status: 'completed',
      date: 'Nov 29, 2024',
      time: '1:45 PM',
      distance: '4.2 km',
      earnings: '₦1,500',
      rating: 5,
      packages: 3
    },
    {
      id: 7,
      trackingId: 'PORT-2024-1200',
      route: 'Warehouse B → Yaba Central',
      status: 'completed',
      date: 'Nov 28, 2024',
      time: '9:30 AM',
      distance: '10.1 km',
      earnings: '₦2,200',
      rating: 4,
      packages: 4
    },
    {
      id: 8,
      trackingId: 'PORT-2024-1195',
      route: 'Ikeja Kiosk → Surulere Hub',
      status: 'completed',
      date: 'Nov 28, 2024',
      time: '5:20 PM',
      distance: '5.9 km',
      earnings: '₦1,700',
      rating: 5,
      packages: 2
    }
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'completed':
        return 'badge-success';
      case 'in-progress':
        return 'badge-info';
      case 'cancelled':
        return 'badge-warning';
      default:
        return 'badge-info';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const filteredDeliveries = deliveries
    .filter(delivery => {
      if (filterStatus === 'all') return true;
      return delivery.status === filterStatus;
    })
    .filter(delivery => {
      if (!searchTerm) return true;
      return delivery.trackingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
             delivery.route.toLowerCase().includes(searchTerm.toLowerCase());
    });

  const stats = {
    total: deliveries.length,
    completed: deliveries.filter(d => d.status === 'completed').length,
    inProgress: deliveries.filter(d => d.status === 'in-progress').length,
    cancelled: deliveries.filter(d => d.status === 'cancelled').length,
    totalEarnings: deliveries
      .filter(d => d.status === 'completed')
      .reduce((sum, d) => sum + parseInt(d.earnings.replace(/[₦,]/g, '')), 0)
  };

  return (
    <div className="fade-in-up px-6 py-12 max-w-7xl mx-auto">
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
        <h2 className="text-4xl font-bold text-gray-900">My Deliveries</h2>
        <p className="text-gray-600 mt-2">View and manage your delivery history</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <p className="text-sm text-gray-500 mb-2">Total Deliveries</p>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500 mb-2">Completed</p>
          <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500 mb-2">In Progress</p>
          <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500 mb-2">Total Earned</p>
          <p className="text-3xl font-bold text-indigo-600">₦{stats.totalEarnings.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setFilterStatus('completed')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'completed'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Completed ({stats.completed})
            </button>
            <button
              onClick={() => setFilterStatus('in-progress')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'in-progress'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              In Progress ({stats.inProgress})
            </button>
            <button
              onClick={() => setFilterStatus('cancelled')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'cancelled'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Cancelled ({stats.cancelled})
            </button>
          </div>

          <input
            type="text"
            placeholder="Search by tracking ID or route..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-80 px-4 py-2 border-2 border-gray-200 rounded-lg"
          />
        </div>
      </div>

      {/* Deliveries List */}
      <div className="space-y-4">
        {filteredDeliveries.length === 0 ? (
          <div className="card p-12 text-center">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
            </svg>
            <p className="text-gray-500 text-lg">No deliveries found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search term</p>
          </div>
        ) : (
          filteredDeliveries.map((delivery) => (
            <div key={delivery.id} className="card p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-sm text-indigo-600 font-semibold">
                      {delivery.trackingId}
                    </span>
                    <span className={`badge ${getStatusBadge(delivery.status)}`}>
                      {getStatusText(delivery.status)}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{delivery.route}</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                      </svg>
                      {delivery.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      {delivery.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                      {delivery.distance}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                      </svg>
                      {delivery.packages} {delivery.packages === 1 ? 'package' : 'packages'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">{delivery.earnings}</p>
                    {delivery.rating && (
                      <div className="flex items-center gap-1 mt-1">
                        <div className="rating">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 ${i < delivery.rating ? '' : 'opacity-30'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-1">{delivery.rating}.0</span>
                      </div>
                    )}
                  </div>
                  <button className="btn-secondary text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyDeliveries;