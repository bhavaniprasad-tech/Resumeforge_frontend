import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { templateMetadata, isPremiumTemplate } from '../templates/templateRegistry';
import { templateApi } from '../api/templateApi';
import { resumeApi } from '../api/resumeApi';
import TemplateCard from '../components/TemplateCard';
import ToastContainer from '../components/ToastContainer';
import { useToast } from '../hooks/useToast';

const Templates = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const { toasts, success, error: showError, removeToast } = useToast();

  useEffect(() => {
    loadTemplates();
  }, [user]);

  const loadTemplates = async () => {
    try {
      const response = await templateApi.getTemplates();
      const { availableTemplates, allTemplates, subscriptionPlan, isPremium } = response.data;
      
      // Map template IDs to template objects with metadata
      const templateList = allTemplates.map(id => ({
        id,
        ...templateMetadata[id],
        premium: !availableTemplates.includes(id),
        isLocked: !availableTemplates.includes(id)
      }));

      setTemplates(templateList);
      setError('');
    } catch (err) {
      console.error('Failed to load templates:', err);
      // Fallback to local template list if API fails
      const allTemplateIds = ['01', '02', '03'];
      const allTemplates = allTemplateIds.map(id => ({
        id,
        ...templateMetadata[id],
        premium: isPremiumTemplate(id),
        isLocked: isPremiumTemplate(id) && user?.subscriptionPlan?.toLowerCase() !== 'premium'
      }));
      setTemplates(allTemplates);
      setError('Failed to load templates from server. Using local data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTemplate = (template) => {
    if (template.isLocked) {
      // Navigate to pricing page for locked templates
      navigate('/pricing');
      return;
    }
    // Store selected template in localStorage for the resume editor
    localStorage.setItem('selectedTemplate', template.id);
    // Navigate to dashboard to create a new resume
    navigate('/dashboard');
  };

  if (loading) return <div className="container mx-auto p-4">Loading templates...</div>;

  return (
    <div className="container mx-auto p-4 max-w-6xl relative pt-20">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      {error && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
          <p className="text-yellow-700">{error}</p>
        </div>
      )}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Choose Your Resume Template</h1>
        <p className="text-gray-600 text-lg mb-2">
          {user?.subscriptionPlan?.toLowerCase() === 'premium'
            ? 'Select from our professionally designed ATS-friendly templates. All templates are available with your premium subscription.'
            : 'Create stunning ATS-optimized resumes. All templates are designed to pass Applicant Tracking Systems.'
          }
        </p>
        {user?.subscriptionPlan?.toLowerCase() !== 'premium' && (
          <p className="text-sm text-orange-600 font-medium">
            🔒 Upgrade to Premium to unlock Modern Sidebar and Creative Visual templates
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {templates.map(template => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={handleSelectTemplate}
          />
        ))}
      </div>

      {user?.subscriptionPlan?.toLowerCase() !== 'premium' && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6 text-center">
          <div className="max-w-md mx-auto">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Unlock Premium Templates</h2>
            <p className="mb-4 text-gray-600">
              Get access to all premium templates with modern designs, advanced layouts, and professional styling.
            </p>
            <button
              onClick={() => navigate('/pricing')}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 rounded-lg hover:from-yellow-600 hover:to-orange-600 font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Upgrade to Premium
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;