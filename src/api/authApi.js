import axiosInstance from './axiosInstance';

export const authApi = {
  register: (data) => axiosInstance.post('/api/auth/register', data),
  login: (data) => axiosInstance.post('/api/auth/login', data),
  verifyEmail: (token) => axiosInstance.get(`/api/auth/verify-email?token=${token}`),
  uploadImage: (formData) => axiosInstance.post('/api/auth/upload-image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  resendVerification: (email) => axiosInstance.post('/api/auth/resend-verification', { email }),
  getProfile: () => axiosInstance.get('/api/auth/profile'),
};