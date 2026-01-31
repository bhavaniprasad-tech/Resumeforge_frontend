import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Link } from 'react-router-dom';
import Modal from './Modal';
import { emailApi } from '../api/emailApi';

const ResumeCard = ({ resume, onDelete, onSuccess, onError }) => {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState({ recipientEmail: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const generateResumePdf = (resumeData) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 40;
    let y = 40;

    const addText = (text, options = {}) => {
      if (!text) return;
      const {
        size = 11,
        bold = false,
        lineHeight = 16,
      } = options;

      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(size);

      const lines = doc.splitTextToSize(String(text), pageWidth - margin * 2);
      lines.forEach((line) => {
        if (y > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.text(line, margin, y);
        y += lineHeight;
      });
    };

    const addSection = (title) => {
      y += 6;
      addText(title, { size: 13, bold: true, lineHeight: 18 });
      y += 2;
    };

    const profile = resumeData.profileInfo || {};
    const contact = resumeData.contactInfo || {};

    addText(profile.fullName || resumeData.title || 'Resume', { size: 18, bold: true, lineHeight: 22 });
    if (profile.designation) {
      addText(profile.designation, { size: 12, lineHeight: 18 });
    }

    const contactParts = [
      contact.email,
      contact.phone,
      contact.location,
      contact.linkedIn,
      contact.github,
      contact.website,
    ].filter(Boolean);

    if (contactParts.length) {
      addText(contactParts.join(' | '), { size: 10, lineHeight: 14 });
    }

    if (profile.summary) {
      addSection('Summary');
      addText(profile.summary);
    }

    if (Array.isArray(resumeData.workExperiences) && resumeData.workExperiences.length) {
      addSection('Work Experience');
      resumeData.workExperiences.forEach((exp) => {
        const title = [exp.position, exp.company].filter(Boolean).join(' - ');
        addText(title, { bold: true });
        const dates = [formatDate(exp.startDate), formatDate(exp.endDate)].filter(Boolean).join(' - ');
        if (dates) addText(dates, { size: 10, lineHeight: 14 });
        if (exp.description) addText(exp.description);
        y += 4;
      });
    }

    if (Array.isArray(resumeData.educations) && resumeData.educations.length) {
      addSection('Education');
      resumeData.educations.forEach((edu) => {
        const title = [edu.degree, edu.institution].filter(Boolean).join(' - ');
        addText(title, { bold: true });
        const dates = [formatDate(edu.startDate), formatDate(edu.endDate)].filter(Boolean).join(' - ');
        if (dates) addText(dates, { size: 10, lineHeight: 14 });
        y += 4;
      });
    }

    if (Array.isArray(resumeData.projects) && resumeData.projects.length) {
      addSection('Projects');
      resumeData.projects.forEach((proj) => {
        addText(proj.name, { bold: true });
        if (proj.technologies) addText(`Technologies: ${proj.technologies}`);
        if (proj.url) addText(`URL: ${proj.url}`);
        if (proj.description) addText(proj.description);
        y += 4;
      });
    }

    if (Array.isArray(resumeData.skills) && resumeData.skills.length) {
      addSection('Skills');
      const skills = resumeData.skills
        .map((skill) => (typeof skill === 'string' ? skill : skill?.name))
        .filter(Boolean)
        .join(', ');
      addText(skills);
    }

    if (Array.isArray(resumeData.certifications) && resumeData.certifications.length) {
      addSection('Certifications');
      resumeData.certifications.forEach((cert) => {
        const title = [cert.title, cert.issuer].filter(Boolean).join(' - ');
        addText(title, { bold: true });
        if (cert.year) addText(cert.year, { size: 10, lineHeight: 14 });
        y += 4;
      });
    }

    if (Array.isArray(resumeData.languages) && resumeData.languages.length) {
      addSection('Languages');
      const languages = resumeData.languages
        .map((lang) => [lang.name, lang.proficiency].filter(Boolean).join(' - '))
        .filter(Boolean)
        .join(', ');
      addText(languages);
    }

    if (Array.isArray(resumeData.interests) && resumeData.interests.length) {
      addSection('Interests');
      addText(resumeData.interests.join(', '));
    }

    return doc.output('blob');
  };

  const handleEmailChange = (e) => {
    setEmailData({ ...emailData, [e.target.name]: e.target.value });
  };

  const handleSendEmail = async () => {
    if (!emailData.recipientEmail) {
      if (onError) onError('Please enter recipient email');
      return;
    }

    setSending(true);
    try {
      const pdfBlob = generateResumePdf(resume);
      const pdfFile = new File([pdfBlob], `${resume.title || 'resume'}.pdf`, { type: 'application/pdf' });

      await emailApi.sendResume(
        emailData.recipientEmail,
        emailData.subject || `Resume: ${resume.title}`,
        emailData.message || 'Please find my resume attached.\n\nBest regards',
        pdfFile
      );
      
      if (onSuccess) onSuccess('Resume sent successfully!');
      setShowEmailModal(false);
      setEmailData({ recipientEmail: '', subject: '', message: '' });
    } catch (err) {
      console.error('Email send error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to send resume. Please try again.';
      if (onError) onError(errorMessage);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="bg-white shadow-md rounded p-4">
        <h3 className="text-lg font-semibold">{resume.title}</h3>
        <p className="text-gray-600">Created: {new Date(resume.createdAt).toLocaleDateString()}</p>
        <div className="mt-4 space-x-2">
          <Link to={`/resume/${resume.id || resume._id}/edit`} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm">
            Edit
          </Link>
          <button
            onClick={() => setShowEmailModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm"
          >
            Email
          </button>
          <button onClick={() => onDelete(resume.id || resume._id)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">
            Delete
          </button>
        </div>
      </div>

      <Modal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        title="Send Resume via Email"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Recipient Email</label>
            <input
              type="email"
              name="recipientEmail"
              value={emailData.recipientEmail}
              onChange={handleEmailChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <input
              type="text"
              name="subject"
              value={emailData.subject}
              onChange={handleEmailChange}
              className="w-full p-2 border rounded"
              placeholder="Resume: [Your Name]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={emailData.message}
              onChange={handleEmailChange}
              className="w-full p-2 border rounded"
              rows="4"
              placeholder="Please find my resume attached..."
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => setShowEmailModal(false)}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSendEmail}
              disabled={sending || !emailData.recipientEmail}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Send Resume'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ResumeCard;