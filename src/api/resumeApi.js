import axiosInstance from "./axiosInstance";

export const resumeApi = {
  createResume: (data) =>
    axiosInstance.post("/api/resumes", {
      title: data.title,
    }),

  getResumes: () =>
    axiosInstance.get("/api/resumes"),

  getResume: (id) =>
    axiosInstance.get(`/api/resumes/${id}`),

  updateResume: (id, data) =>
    axiosInstance.put(`/api/resumes/${id}`, data),

  deleteResume: (id) =>
    axiosInstance.delete(`/api/resumes/${id}`),

  // ✅ FIXED VERSION
  uploadImages: (id, thumbnail, profileImage) => {
    const formData = new FormData();

    if (thumbnail) formData.append("thumbnail", thumbnail);
    if (profileImage) formData.append("profileImage", profileImage);

    // ❌ DO NOT override headers
    // ✅ Axios keeps Authorization header intact
    return axiosInstance.put(
      `/api/resumes/${id}/upload-images`,
      formData
    );
  },
};
