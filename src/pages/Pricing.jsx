import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Pricing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleUpgrade = () => {
    if (user) {
      navigate('/payment');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="container mx-auto p-4 pt-20">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Pricing Plans</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose the perfect plan for your resume building needs
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Free Plan</h2>
          <p className="text-4xl font-bold mb-4">$0<span className="text-lg font-normal">/month</span></p>
          <ul className="mb-6 space-y-2">
            <li>✓ Basic resume templates</li>
            <li>✓ Standard sections</li>
            <li>✓ PDF export</li>
            <li>✗ Premium templates</li>
            <li>✗ Advanced customization</li>
          </ul>
          <button className="w-full bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700">
            Current Plan
          </button>
        </div>
        <div className="bg-blue-50 shadow-lg rounded-lg p-6 border-2 border-blue-500">
          <h2 className="text-2xl font-semibold mb-4">Premium Plan</h2>
          <p className="text-4xl font-bold mb-4">₹999<span className="text-lg font-normal">/month</span></p>
          <ul className="mb-6 space-y-2">
            <li>✓ All free features</li>
            <li>✓ Premium templates</li>
            <li>✓ Advanced customization</li>
            <li>✓ Priority support</li>
            <li>✓ Unlimited resumes</li>
          </ul>
          <button
            onClick={handleUpgrade}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            {user?.subscriptionPlan?.toLowerCase() === 'premium' ? 'Current Plan' : 'Upgrade Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;