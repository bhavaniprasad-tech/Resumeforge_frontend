import Template01 from './Template01/Template01';
import Template02 from './Template02/Template02';
import Template03 from './Template03/Template03';

// Template registry - maps template IDs to components
export const templateRegistry = {
  '01': Template01,
  '02': Template02,
  '03': Template03,
};

// Template metadata - ATS-friendly according to industry standards
export const templateMetadata = {
  '01': {
    name: 'Classic Professional',
    description: '100% ATS-optimized single-column layout. Industry-standard format with clean typography, standard fonts (Arial/Calibri), and proper section hierarchy. Perfect for all Applicant Tracking Systems.',
    category: 'Basic',
    atsFriendly: true,
    features: ['100% ATS-Optimized', 'Single Column', 'Standard Fonts', 'Industry Standard', 'Clean Format'],
    preview: '/templates/preview-01.png',
  },
  '02': {
    name: 'Modern Professional',
    description: '100% ATS-friendly single-column professional layout. Modern design with clean formatting, standard fonts, and optimal spacing. Fully compatible with all ATS systems.',
    category: 'Premium',
    atsFriendly: true,
    features: ['100% ATS-Optimized', 'Single Column', 'Modern Design', 'Professional Format', 'Clean Layout'],
    preview: '/templates/preview-02.png',
  },
  '03': {
    name: 'Clean Professional',
    description: '100% ATS-compatible clean professional layout. Simple, elegant design with standard formatting that passes all ATS screening. Ideal for all industries.',
    category: 'Premium',
    atsFriendly: true,
    features: ['100% ATS-Optimized', 'Single Column', 'Clean Design', 'Professional Format', 'ATS Compatible'],
    preview: '/templates/preview-03.png',
  },
};

// Get template component by ID
export const getTemplateComponent = (templateId) => {
  return templateRegistry[templateId] || Template01; // Fallback to Template01
};

// Check if template is premium
export const isPremiumTemplate = (templateId) => {
  return templateId === '02' || templateId === '03';
};

// Get available templates based on subscription
export const getAvailableTemplates = (userSubscription) => {
  // If no subscription or basic subscription, only get Template01
  if (!userSubscription || userSubscription === 'basic') {
    return ['01'];
  }
  // Premium users get all templates
  if (userSubscription === 'premium') {
    return ['01', '02', '03'];
  }
  // Default to basic
  return ['01'];
};