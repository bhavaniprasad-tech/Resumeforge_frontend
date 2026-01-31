import React from 'react';
import { useAuth } from '../context/AuthContext';
import { templateMetadata, getAvailableTemplates } from '../templates/templateRegistry';
import TemplateCard from './TemplateCard';

const TemplateSelectionModal = ({ isOpen, onClose, onSelectTemplate }) => {
  const { user } = useAuth();

  if (!isOpen) return null;

  const userPlan = user?.subscriptionPlan?.toLowerCase() || 'basic';
  const availableTemplates = getAvailableTemplates(userPlan);
  const allTemplates = ['01', '02', '03'];

  const templates = allTemplates.map(id => ({
    id,
    ...templateMetadata[id],
    premium: !availableTemplates.includes(id),
    isLocked: !availableTemplates.includes(id)
  }));

  const handleTemplateSelect = (template) => {
    if (template.isLocked) {
      return; // Don't allow selection of locked templates
    }
    onSelectTemplate(template.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl p-6 max-w-6xl w-full my-8 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Choose Your Resume Template</h2>
            <p className="text-gray-600 mt-1">
              All templates are ATS-friendly and optimized for Applicant Tracking Systems
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {templates.map(template => (
            <div key={template.id} className="transform transition-transform hover:scale-105">
              <TemplateCard
                template={template}
                onSelect={handleTemplateSelect}
              />
            </div>
          ))}
        </div>

        {userPlan !== 'premium' && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Upgrade to Premium</span> to unlock all 3 professional templates
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateSelectionModal;
