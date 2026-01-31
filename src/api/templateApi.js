import axiosInstance from './axiosInstance';

export const templateApi = {
  getTemplates: () => axiosInstance.get('/api/templates'),
};