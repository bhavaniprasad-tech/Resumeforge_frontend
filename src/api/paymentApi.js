import axiosInstance from './axiosInstance';

export const paymentApi = {
  // Create a new payment order
  createOrder: (planType) => axiosInstance.post('/api/payment/create-order', { planType }, {
    headers: {
      'Content-Type': 'application/json',
    },
  }),
  
  // Verify payment with Razorpay
  verifyPayment: (data) => axiosInstance.post('/api/payment/verify', {
    razorpay_Order_Id: data.razorpay_Order_Id || data.razorpay_order_id,
    razorpay_Payment_Id: data.razorpay_Payment_Id || data.razorpay_payment_id,
    razorpay_signature: data.razorpay_signature,
  }, {
    headers: {
      'Content-Type': 'application/json',
    },
  }),
  
  // Get user's payment history
  getPaymentHistory: () => axiosInstance.get('/api/payment/history'),
  
  // Get details of a specific order
  getOrderDetails: (orderId) => axiosInstance.get(`/api/payment/order/${orderId}`),
};