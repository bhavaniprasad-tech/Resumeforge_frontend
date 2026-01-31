import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { paymentApi } from '../api/paymentApi';
import ToastContainer from '../components/ToastContainer';
import { useToast } from '../hooks/useToast';

const Payments = () => {
  const { toasts, removeToast, showToast } = useToast();
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentHistory, setPaymentHistory] = useState([]);
  // Vite uses VITE_ prefix for environment variables
  const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || '';

  // Debug: Log environment variables on mount
  useEffect(() => {
    console.log('Razorpay Key loaded:', razorpayKey ? 'YES' : 'NO');
    console.log('Environment variables:', {
      VITE_RAZORPAY_KEY_ID: import.meta.env.VITE_RAZORPAY_KEY_ID,
      VITE_API_URL: import.meta.env.VITE_API_URL
    });
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      const response = await paymentApi.getPaymentHistory();
      setPaymentHistory(response.data);
    } catch (err) {
      console.error('Failed to load payment history');
    }
  };

  const handlePayment = async () => {
    // Check if Razorpay key is configured
    if (!razorpayKey || razorpayKey.trim() === '') {
      showToast('Razorpay configuration error: Payment key is missing. Please set VITE_RAZORPAY_KEY_ID in your .env file.', 'error');
      console.error('Razorpay Key Error: VITE_RAZORPAY_KEY_ID is not set in environment variables');
      return;
    }

    if (!window.Razorpay) {
      alert('Razorpay SDK failed to load. Please refresh the page.');
      return;
    }

    setLoading(true);
    try {
      // Create order on the backend - backend expects planType
      const orderResponse = await paymentApi.createOrder('premium');
      const { orderId, amount, currency } = orderResponse.data;

      const options = {
        key: razorpayKey,
        amount: amount,
        currency: currency,
        name: 'ResumeForge',
        description: 'Premium Subscription',
        order_id: orderId,
        handler: async (response) => {
          try {
            // Verify payment with backend - backend expects capital O in Order_Id
            const verifyResponse = await paymentApi.verifyPayment({
              razorpay_Order_Id: response.razorpay_order_id,
              razorpay_Payment_Id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verifyResponse.data.status === 'success') {
              showToast('Payment successful! Your subscription has been upgraded to Premium.', 'success');
              // Refresh payment history
              await fetchPaymentHistory();
              // Refresh user data to get updated subscription
              await refreshUser();
              // Small delay before reload to show toast
              setTimeout(() => {
                window.location.reload();
              }, 1500);
            } else {
              throw new Error(verifyResponse.data.message || 'Payment verification failed');
            }
          } catch (err) {
            console.error('Payment verification error:', err);
            showToast(`Payment verification failed: ${err.message}`, 'error');
          }
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#3B82F6',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (response) => {
        console.error('Payment failed:', response.error);
        showToast(`Payment failed: ${response.error.description || 'Unknown error'}`, 'error');
      });
      rzp.open();
    } catch (err) {
      console.error('Payment error:', err);
      alert(`Failed to initiate payment: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Rest of your component code...
  if (user?.subscriptionPlan?.toLowerCase() === 'premium') {
    return (
      <div className="container mx-auto p-4 relative">
        <ToastContainer toasts={toasts} removeToast={removeToast} />
        <h1 className="text-2xl font-bold mb-4">Payments</h1>
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          You are currently on the Premium plan!
        </div>
        <h2 className="text-xl font-semibold mb-4">Payment History</h2>
        <div className="space-y-2">
          {paymentHistory.map((payment, index) => (
            <div key={index} className="bg-white shadow p-4 rounded">
              <p>Amount: ₹{payment.amount / 100}</p>
              <p>Status: {payment.status}</p>
              <p>Date: {new Date(payment.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-md relative">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <h1 className="text-2xl font-bold mb-4">Upgrade to Premium</h1>
      <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-4">
        <h2 className="text-lg font-semibold mb-2">Premium Plan - ₹999/month</h2>
        <ul className="text-sm space-y-1">
          <li>✓ Access to premium templates</li>
          <li>✓ Advanced customization options</li>
          <li>✓ Priority customer support</li>
          <li>✓ Unlimited resume downloads</li>
        </ul>
      </div>
      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Pay ₹999 and Upgrade'}
      </button>
    </div>
  );
};

export default Payments;