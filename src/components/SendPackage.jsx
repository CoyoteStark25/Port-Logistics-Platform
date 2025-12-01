import { useState } from 'react';

const SendPackage = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    size: '',
    value: '',
    destination: '',
    recipientName: '',
    recipientPhone: '',
    paymentMethod: 'card'
  });

  const calculateTotal = () => {
    const portalFee = 200;
    const courierCharge = 1000;
    const insurance = 100;
    return portalFee + courierCharge + insurance;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.size || !formData.destination || !formData.recipientName || !formData.recipientPhone) {
      alert('Please fill in all required fields');
      return;
    }

    const trackingId = 'PORT-2024-' + Math.floor(Math.random() * 9000 + 1000);
    onSubmit(trackingId);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fade-in-up px-6 py-12 max-w-4xl mx-auto">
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
        <h2 className="text-4xl font-bold text-gray-900">Send a Package</h2>
        <p className="text-gray-600 mt-2">Fill in the details to send your package</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8">
        <div className="space-y-6">
          {/* Package Details */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Package Details</label>
            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg mb-3"
              required
            >
              <option value="">Select package size</option>
              <option value="small">Small (up to 2kg)</option>
              <option value="medium">Medium (2-5kg)</option>
              <option value="large">Large (5-10kg)</option>
            </select>
            <input
              type="number"
              name="value"
              value={formData.value}
              onChange={handleChange}
              placeholder="Package value (₦)"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              min="0"
              required
            />
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Destination</label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            >
              <option value="">Select destination portal</option>
              <option value="ikeja">Ikeja Portal</option>
              <option value="ajah">Ajah Porters</option>
              <option value="yaba">Yaba Central Portal</option>
              <option value="lekki">Lekki Portal</option>
              <option value="vi">Victoria Island Hub</option>
            </select>
          </div>

          {/* Recipient Information */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Recipient Information</label>
            <input
              type="text"
              name="recipientName"
              value={formData.recipientName}
              onChange={handleChange}
              placeholder="Recipient name"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg mb-3"
              required
            />
            <input
              type="tel"
              name="recipientPhone"
              value={formData.recipientPhone}
              onChange={handleChange}
              placeholder="Recipient phone (e.g., +234 801 234 5678)"
              pattern="[\+]?[0-9]{10,15}"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>

          {/* Price Breakdown */}
          <div className="p-6 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-4">Price Breakdown</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Portal Fee</span>
                <span className="font-semibold">₦200</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Courier Charge</span>
                <span className="font-semibold">₦1,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Insurance (Optional)</span>
                <span className="font-semibold">₦100</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-bold text-2xl text-indigo-600">₦{calculateTotal().toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method</label>
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                className={`p-4 border-2 rounded-lg transition-all ${
                  formData.paymentMethod === 'card'
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
              >
                <div className="font-semibold text-gray-900">Card</div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paymentMethod: 'transfer' })}
                className={`p-4 border-2 rounded-lg transition-all ${
                  formData.paymentMethod === 'transfer'
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
              >
                <div className="font-semibold text-gray-900">Transfer</div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paymentMethod: 'wallet' })}
                className={`p-4 border-2 rounded-lg transition-all ${
                  formData.paymentMethod === 'wallet'
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
              >
                <div className="font-semibold text-gray-900">Wallet</div>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary w-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
            </svg>
            Proceed to Payment
          </button>
        </div>
      </form>
    </div>
  );
};

export default SendPackage;