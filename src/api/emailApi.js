import axiosInstance from './axiosInstance';

export const emailApi = {
  sendResume: (recipientEmail, subject, message, pdfFile) => {
    const formData = new FormData();
    formData.append('recipientEmail', recipientEmail);
    formData.append('subject', subject || 'Resume Application');
    formData.append('message', message || 'Please find my resume attached.\n\nBest regards');
    formData.append('pdfFile', pdfFile);
    return axiosInstance.post('/api/email/send-resume', formData);
  },
};