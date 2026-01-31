import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTemplateComponent, getAvailableTemplates, templateMetadata } from '../templates/templateRegistry';

const ResumePreview = ({ resume }) => {
  const { user } = useAuth();
  const [selectedTemplate, setSelectedTemplate] = useState('01'); // Default to Template01

  useEffect(() => {
    // Check if a template was selected from localStorage
    const storedTemplate = localStorage.getItem('selectedTemplate');
    if (storedTemplate) {
      // Check if user has access to this template
      const userPlan = user?.subscriptionPlan?.toLowerCase() || 'basic';
      const availableTemplates = getAvailableTemplates(userPlan);
      if (availableTemplates.includes(storedTemplate)) {
        setSelectedTemplate(storedTemplate);
      } else {
        // User doesn't have access, default to first available template
        setSelectedTemplate(availableTemplates[0] || '01');
        localStorage.setItem('selectedTemplate', availableTemplates[0] || '01');
      }
    }
  }, [user]);

  if (!resume) return null;

  // Get available templates for this user
  const userPlan = user?.subscriptionPlan?.toLowerCase() || 'basic';
  const availableTemplates = getAvailableTemplates(userPlan);

  // Get the template component dynamically
  const TemplateComponent = getTemplateComponent(selectedTemplate);

  // Update resume template theme if changed
  const resumeWithTemplate = {
    ...resume,
    template: {
      ...resume.template,
      theme: selectedTemplate,
      colorPalette: resume.template?.colorPalette || ['#000000', '#333333', '#666666']
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Template Selector */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-end">
          <select
            value={selectedTemplate}
            onChange={(e) => {
              setSelectedTemplate(e.target.value);
              localStorage.setItem('selectedTemplate', e.target.value);
            }}
            className="text-sm border border-gray-300 rounded px-2 py-1 bg-white"
          >
            {availableTemplates.map(templateId => (
              <option key={templateId} value={templateId}>
                {templateMetadata[templateId]?.name || `Template ${templateId}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Template Content - Full page display without scroll constraints */}
      <div className="w-full" style={{ minHeight: 'auto' }}>
        <TemplateComponent resume={resumeWithTemplate} />
      </div>
    </div>
  );
};

export default ResumePreview;