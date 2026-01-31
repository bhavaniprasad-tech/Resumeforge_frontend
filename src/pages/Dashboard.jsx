import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { resumeApi } from "../api/resumeApi";
import ResumeCard from "../components/ResumeCard";
import Loader from "../components/Loader";
import TemplateSelectionModal from "../components/TemplateSelectionModal";
import ToastContainer from "../components/ToastContainer";
import { useToast } from "../hooks/useToast";
import {
  FiPlus,
  FiFileText,
  FiAward,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

const Dashboard = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState({
    show: false,
    id: null,
  });

  const { toasts, success, error: showError, removeToast } = useToast();

  // ✅ Fetch resumes (NO loading control here)
  const fetchResumes = async () => {
    try {
      const response = await resumeApi.getResumes();
      setResumes(response.data || []);
      setError("");
    } catch (err) {
      console.error("Failed to fetch resumes:", err);
      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
      } else {
        setError("Failed to load resumes");
      }
    }
  };

  // ✅ Correct auth-safe initialization
  useEffect(() => {
    if (!user) return;

    const init = async () => {
      try {
        await fetchResumes();
        await refreshUser();
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [user, refreshUser]);

  const handleDelete = (id) => {
    setShowDeleteConfirm({ show: true, id });
  };

  const confirmDelete = async () => {
    const { id } = showDeleteConfirm;
    try {
      await resumeApi.deleteResume(id);
      setResumes((prev) =>
        prev.filter((r) => (r.id || r._id) !== id)
      );
      success("Resume deleted successfully");
    } catch (err) {
      console.error("Delete error:", err);
      showError(
        err.response?.data?.message ||
          "Failed to delete resume. Please try again."
      );
    } finally {
      setShowDeleteConfirm({ show: false, id: null });
    }
  };

  const handleCreate = () => {
    setShowTemplateModal(true);
  };

  const handleTemplateSelect = async (templateId) => {
    localStorage.setItem("selectedTemplate", templateId);
    try {
      const title = `My Resume ${resumes.length + 1}`;
      const response = await resumeApi.createResume({ title });
      const newResumeId = response.data.id || response.data._id;
      success("Resume created successfully");
      navigate(`/resume/${newResumeId}/edit`);
    } catch (err) {
      console.error("Create resume error:", err);
      showError(
        err.response?.data?.message || "Failed to create resume"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader message="Loading your resumes..." />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Delete Confirmation */}
      {showDeleteConfirm.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Delete Resume</h3>
            <p className="mb-6 text-gray-600">
              Are you sure you want to delete this resume?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setShowDeleteConfirm({ show: false, id: null })
                }
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <TemplateSelectionModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        onSelectTemplate={handleTemplateSelect}
      />

      {/* Welcome Section */}
      {user && (
        <div className="bg-gray-50 p-6 rounded-xl mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            Manage and build your resumes easily.
          </p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Resumes */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Your Resumes</h2>
          <p className="text-gray-500">
            {resumes.length === 0
              ? "No resumes yet"
              : `You have ${resumes.length} resumes`}
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center"
        >
          <FiPlus className="mr-2" /> New Resume
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">
            Create your first resume to get started
          </p>
          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-6 py-3 rounded"
          >
            Create Resume
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id || resume._id}
              resume={resume}
              onDelete={handleDelete}
              onSuccess={success}
              onError={showError}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
