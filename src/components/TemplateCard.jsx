import React from 'react';
import { useNavigate } from 'react-router-dom';

const TemplateCard = ({ template, onSelect }) => {
  const handleClick = () => {
    onSelect(template);
  };

  const getTemplatePreview = (templateId) => {
    // Simple colored preview based on template ID
    const previews = {
      '01': 'bg-gradient-to-br from-blue-100 to-blue-200',
      '02': 'bg-gradient-to-br from-purple-100 to-purple-200',
      '03': 'bg-gradient-to-br from-green-100 to-green-200'
    };
    return previews[templateId] || 'bg-gray-100';
  };

  return (
    <div className={`relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${template.isLocked ? 'opacity-75' : ''}`}>
      {/* Template Preview */}
      <div className={`h-48 ${getTemplatePreview(template.id)} flex items-center justify-center relative`}>
        <div className="text-center">
          <div className="w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
            <span className="text-2xl">
              {template.id === '01' ? '📄' : template.id === '02' ? '🎨' : '🚀'}
            </span>
          </div>
          <span className="text-gray-600 font-medium text-sm">Template {template.id}</span>
        </div>

        {/* Lock Overlay for Premium Templates */}
        {template.isLocked && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-4xl mb-2">🔒</div>
              <div className="text-sm font-semibold">Premium</div>
            </div>
          </div>
        )}

        {/* Premium Badge */}
        {template.premium && !template.isLocked && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
            PREMIUM
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{template.name}</h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{template.description}</p>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
              {template.category}
            </span>
            {template.atsFriendly && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                ✓ ATS-Friendly
              </span>
            )}
            {template.features && template.features.slice(0, 2).map((feature, idx) => (
              <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleClick}
          disabled={template.isLocked}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md ${
            template.isLocked
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 hover:shadow-lg'
          }`}
        >
          {template.isLocked ? '🔒 Upgrade to Premium' : '✨ Use This Template'}
        </button>
      </div>
    </div>
  );
};

export default TemplateCard;