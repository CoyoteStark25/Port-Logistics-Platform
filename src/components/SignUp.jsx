import { useState } from 'react';

const SignUp = ({ onSignUp, onBackToSignIn }) => {
  const [step, setStep] = useState('role-selection'); // role-selection, client-form, portal-form, courier-form
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    // Common fields
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Portal-specific
    shopName: '',
    shopAddress: '',
    city: '',
    state: '',
    storageCapacity: '',
    shopPhoto: null,
    identificationDoc: null,
    
    // Courier-specific
    vehicleType: '',
    vehicleNumber: '',
    driverLicense: null,
    vehicleInsurance: null,
    guarantorName: '',
    guarantorPhone: '',
  });

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setStep(`${role}-form`);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (formData.phone.length < 10) {
      alert('Please enter a valid phone number');
      return;
    }

    // Success
    alert(`Account created successfully! Welcome ${formData.fullName}`);
    onSignUp(selectedRole);
  };

  const renderRoleSelection = () => (
    <div className="fade-in-up">
      <button
        onClick={onBackToSignIn}
        className="flex items-center gap-2 text-white/80 hover:text-white mb-6"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to Sign In
      </button>

      <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
      <p className="text-white/80 mb-8">Select your role to get started</p>

      <div className="space-y-4">
        <button
          onClick={() => handleRoleSelect('client')}
          className="w-full p-5 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl hover:bg-white/20 hover:border-white/40 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-500 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-white text-lg">Client</h3>
              <p className="text-sm text-white/70">Send & receive packages</p>
            </div>
            <svg className="w-6 h-6 text-white/60 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </button>

        <button
          onClick={() => handleRoleSelect('portal')}
          className="w-full p-5 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl hover:bg-white/20 hover:border-white/40 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-white text-lg">Portal Owner</h3>
              <p className="text-sm text-white/70">Manage pickup location & earn</p>
            </div>
            <svg className="w-6 h-6 text-white/60 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </button>

        <button
          onClick={() => handleRoleSelect('courier')}
          className="w-full p-5 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl hover:bg-white/20 hover:border-white/40 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-amber-500 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/>
              </svg>
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-white text-lg">Courier</h3>
              <p className="text-sm text-white/70">Deliver packages & earn money</p>
            </div>
            <svg className="w-6 h-6 text-white/60 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </button>
      </div>
    </div>
  );

  const renderClientForm = () => (
    <div className="fade-in-up">
      <button
        onClick={() => setStep('role-selection')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back
      </button>

      <h2 className="text-3xl font-bold text-gray-900 mb-2">Client Sign Up</h2>
      <p className="text-gray-600 mb-8">Create your account to start sending packages</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+234 801 234 5678"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a strong password"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password *</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div className="pt-4">
          <button type="submit" className="btn-primary w-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
            </svg>
            Create Account
          </button>
        </div>
      </form>
    </div>
  );

  const renderPortalForm = () => (
    <div className="fade-in-up">
      <button
        onClick={() => setStep('role-selection')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back
      </button>

      <h2 className="text-3xl font-bold text-gray-900 mb-2">Portal Owner Sign Up</h2>
      <p className="text-gray-600 mb-8">Register your shop as a pickup portal</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Shop Name *</label>
            <input
              type="text"
              name="shopName"
              value={formData.shopName}
              onChange={handleChange}
              placeholder="Your shop name"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="shop.email@example.com"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+234 801 234 5678"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Shop Address *</label>
          <input
            type="text"
            name="shopAddress"
            value={formData.shopAddress}
            onChange={handleChange}
            placeholder="Street address"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g., Lagos"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">State *</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            >
              <option value="">Select state</option>
              <option value="lagos">Lagos</option>
              <option value="abuja">Abuja</option>
              <option value="rivers">Rivers</option>
              <option value="oyo">Oyo</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Storage Capacity *</label>
          <select
            name="storageCapacity"
            value={formData.storageCapacity}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          >
            <option value="">Select capacity</option>
            <option value="small">Small (up to 50 packages)</option>
            <option value="medium">Medium (50-150 packages)</option>
            <option value="large">Large (150+ packages)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Shop Photo *</label>
          <input
            type="file"
            name="shopPhoto"
            onChange={handleChange}
            accept="image/*"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Upload a clear photo of your shop front</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Identification Document (KYC) *</label>
          <input
            type="file"
            name="identificationDoc"
            onChange={handleChange}
            accept="image/*,.pdf"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
          <p className="text-xs text-gray-500 mt-1">National ID, Driver's License, or Passport</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>
        </div>

        <div className="pt-4">
          <button type="submit" className="btn-primary w-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
            </svg>
            Submit Application
          </button>
          <p className="text-xs text-gray-500 text-center mt-3">
            Your application will be reviewed within 24-48 hours
          </p>
        </div>
      </form>
    </div>
  );

  const renderCourierForm = () => (
    <div className="fade-in-up">
      <button
        onClick={() => setStep('role-selection')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back
      </button>

      <h2 className="text-3xl font-bold text-gray-900 mb-2">Courier Sign Up</h2>
      <p className="text-gray-600 mb-8">Join our delivery network and start earning</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+234 801 234 5678"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Vehicle Type *</label>
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            >
              <option value="">Select vehicle</option>
              <option value="motorcycle">Motorcycle</option>
              <option value="tricycle">Tricycle (Keke)</option>
              <option value="car">Car</option>
              <option value="van">Van</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Vehicle Number *</label>
            <input
              type="text"
              name="vehicleNumber"
              value={formData.vehicleNumber}
              onChange={handleChange}
              placeholder="e.g., ABC-123-XY"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Driver's License *</label>
          <input
            type="file"
            name="driverLicense"
            onChange={handleChange}
            accept="image/*,.pdf"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Vehicle Insurance (Optional)</label>
          <input
            type="file"
            name="vehicleInsurance"
            onChange={handleChange}
            accept="image/*,.pdf"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
          />
        </div>

        <div className="border-t pt-4 mt-4">
          <h3 className="font-bold text-gray-900 mb-3">Guarantor Information</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Guarantor Name *</label>
              <input
                type="text"
                name="guarantorName"
                value={formData.guarantorName}
                onChange={handleChange}
                placeholder="Full name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Guarantor Phone *</label>
              <input
                type="tel"
                name="guarantorPhone"
                value={formData.guarantorPhone}
                onChange={handleChange}
                placeholder="+234 801 234 5678"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
                required
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              required
            />
          </div>
        </div>

        <div className="pt-4">
          <button type="submit" className="btn-primary w-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
            </svg>
            Submit Application
          </button>
          <p className="text-xs text-gray-500 text-center mt-3">
            Your application will be reviewed within 24-48 hours
          </p>
        </div>
      </form>
    </div>
  );

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden py-12">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl px-6">
        {step === 'role-selection' && (
          <div className="text-center">
            {renderRoleSelection()}
          </div>
        )}

        {(step === 'client-form' || step === 'portal-form' || step === 'courier-form') && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-10 max-h-[90vh] overflow-y-auto">
            {step === 'client-form' && renderClientForm()}
            {step === 'portal-form' && renderPortalForm()}
            {step === 'courier-form' && renderCourierForm()}
          </div>
        )}
      </div>
    </section>
  );
};

export default SignUp;