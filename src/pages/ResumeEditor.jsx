import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeApi } from '../api/resumeApi';

import ProfileInfo from '../components/resume-sections/ProfileInfo';
import ContactInfo from '../components/resume-sections/ContactInfo';
import WorkExperiences from '../components/resume-sections/WorkExperiences';
import Educations from '../components/resume-sections/Educations';
import Skills from '../components/resume-sections/Skills';
import Projects from '../components/resume-sections/Projects';
import Certifications from '../components/resume-sections/Certifications';
import Languages from '../components/resume-sections/Languages';
import Interests from '../components/resume-sections/Interests';

import ResumePreview from '../components/ResumePreview';
import ColorPaletteSelector from '../components/ColorPaletteSelector';

import ToastContainer from '../components/ToastContainer';
import { useToast } from '../hooks/useToast';

const ResumeEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { toasts, success, error: showError, removeToast } = useToast();

  useEffect(() => {
    fetchResume();
    // eslint-disable-next-line
  }, [id, user]);

  const fetchResume = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    // New resume
    if (!id || id === 'undefined') {
      const defaultTemplate =
        localStorage.getItem('selectedTemplate') || '01';

      localStorage.setItem('selectedTemplate', defaultTemplate);

      setResume({
        title: 'New Resume',
        profileInfo: {},
        contactInfo: {},
        workExperiences: [],
        educations: [],
        skills: [],
        projects: [],
        certifications: [],
        languages: [],
        interests: [],
        template: {
          theme: defaultTemplate,
          colorPalette: ['#000000', '#333333', '#666666']
        }
      });

      setLoading(false);
      return;
    }

    try {
      const response = await resumeApi.getResume(id);
      const data = response.data;

      setResume({
        ...data,
        id: data.id || data._id,
        profileInfo: data.profileInfo || {},
        contactInfo: data.contactInfo || {},
        workExperiences: data.workExperiences || [],
        educations: data.educations || [],
        skills: data.skills || [],
        projects: data.projects || [],
        certifications: data.certifications || [],
        languages: data.languages || [],
        interests: data.interests || [],
        template: data.template || {
          theme: localStorage.getItem('selectedTemplate') || '01',
          colorPalette: ['#000000', '#333333', '#666666']
        }
      });
    } catch (err) {
      if (err.response?.status === 401) {
        showError('Session expired or unauthorized while loading resume. Please re-login and try again.');
      } else {
        showError('Failed to load resume.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!resume) return;

    // Check if token exists
    const token = localStorage.getItem('token');
    if (!token) {
      showError('Your session has expired. Please log in again.');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    setSaving(true);

    try {
      const templateTheme =
        resume.template?.theme ||
        localStorage.getItem('selectedTemplate') ||
        '01';

      const resumePayload = {
        title: resume.title || 'New Resume',
        profileInfo: resume.profileInfo || {},
        contactInfo: resume.contactInfo || {},
        workExperiences: resume.workExperiences || [],
        educations: resume.educations || [],
        skills: resume.skills || [],
        projects: resume.projects || [],
        certifications: resume.certifications || [],
        languages: resume.languages || [],
        interests: resume.interests || [],
        template: {
          theme: templateTheme,
          colorPalette:
            resume.template?.colorPalette || [
              '#000000',
              '#333333',
              '#666666'
            ]
        }
      };

      if (id && id !== 'undefined') {
        console.log('Updating resume with ID:', id);
        console.log('Resume payload:', resumePayload);
        const response = await resumeApi.updateResume(id, resumePayload);
        console.log('Update response:', response.data);
        success('Resume updated successfully');
      } else {
        console.log('Creating new resume');
        const createRes = await resumeApi.createResume({
          title: resume.title || 'New Resume'
        });
        console.log('Create response:', createRes.data);

        const newId = createRes.data.id || createRes.data._id;
        console.log('Updating new resume with ID:', newId);
        await resumeApi.updateResume(newId, resumePayload);
        success('Resume created successfully');

        navigate(`/resume/${newId}/edit`);
        return;
      }
    } catch (err) {
      console.error('Save error:', err);
      console.error('Error response:', err.response);
      console.error('Error status:', err.response?.status);
      console.error('Error data:', err.response?.data);

      if (err.response?.status === 401) {
        showError('Session expired or unauthorized. Please log in again to continue saving.');
      } else if (err.response?.status === 403) {
        showError('You do not have permission to save this resume.');
      } else if (err.response?.status === 404) {
        showError('Resume not found. It may have been deleted.');
      } else {
        const errorMessage = err.response?.data?.message || 
                           err.response?.data?.error || 
                           'Failed to save resume. Please try again.';
        showError(errorMessage);
      }
    } finally {
      setSaving(false);
    }
  };

  const updateSection = (section, data) => {
    setResume(prev => ({ ...prev, [section]: data }));
  };

  const handleColorPaletteChange = colors => {
    setResume(prev => ({
      ...prev,
      template: {
        ...prev.template,
        theme:
          prev.template?.theme ||
          localStorage.getItem('selectedTemplate') ||
          '01',
        colorPalette: colors
      }
    }));
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!resume) {
    return <div className="p-6">Failed to load resume</div>;
  }

  return (
    <div className="container mx-auto p-4 pt-24 md:pt-28">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* LEFT: EDITOR */}
        <div className="lg:col-span-2 space-y-6">
          <ColorPaletteSelector
            selectedColors={
              resume.template?.colorPalette || [
                '#000000',
                '#333333',
                '#666666'
              ]
            }
            onColorChange={handleColorPaletteChange}
          />

          <ProfileInfo
            data={resume.profileInfo}
            onChange={data => updateSection('profileInfo', data)}
          />
          <ContactInfo
            data={resume.contactInfo}
            onChange={data => updateSection('contactInfo', data)}
          />
          <WorkExperiences
            data={resume.workExperiences}
            onChange={data => updateSection('workExperiences', data)}
          />
          <Educations
            data={resume.educations}
            onChange={data => updateSection('educations', data)}
          />
          <Skills
            data={resume.skills}
            onChange={data => updateSection('skills', data)}
          />
          <Projects
            data={resume.projects}
            onChange={data => updateSection('projects', data)}
          />
          <Certifications
            data={resume.certifications}
            onChange={data =>
              updateSection('certifications', data)
            }
          />
          <Languages
            data={resume.languages}
            onChange={data => updateSection('languages', data)}
          />
          <Interests
            data={resume.interests}
            onChange={data => updateSection('interests', data)}
          />
        </div>

        {/* RIGHT: LIVE PREVIEW */}
        <div className="lg:col-span-3">
          {/* HEADER - Always visible, outside scroll container */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Live Preview
            </h2>

            <button
              onClick={async () => {
                await handleSave();
                setTimeout(() => navigate('/dashboard'), 1200);
              }}
              disabled={saving}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              {saving ? 'Saving...' : 'Save & Exit'}
            </button>
          </div>

          {/* PREVIEW - Scrollable container */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:overflow-y-auto bg-gray-100 p-4 rounded-lg">
            <ResumePreview resume={resume} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeEditor;
