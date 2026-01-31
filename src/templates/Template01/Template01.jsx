import React from 'react';
import './Template01.css';

const Template01 = ({ resume }) => {
  if (!resume) return null;

  // Get color palette from template or use defaults
  const colorPalette = resume.template?.colorPalette || ['#000000', '#333333', '#666666'];
  const primaryColor = colorPalette[0] || '#000000';
  const secondaryColor = colorPalette[1] || '#333333';

  return (
    <div className="template01-container">
      {/* Header Section */}
      <header className="template01-header">
        <h1 className="template01-name">
          {resume.profileInfo?.fullName || 'Your Name'}
        </h1>
        <div className="template01-contact">
          {resume.contactInfo?.email && (
            <span className="template01-contact-item">{resume.contactInfo.email}</span>
          )}
          {resume.contactInfo?.phone && (
            <span className="template01-contact-item">{resume.contactInfo.phone}</span>
          )}
          {resume.contactInfo?.location && (
            <span className="template01-contact-item">{resume.contactInfo.location}</span>
          )}
          {resume.contactInfo?.linkedIn && (
            <a href={resume.contactInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="template01-contact-item text-blue-600 hover:underline">
              LinkedIn
            </a>
          )}
          {resume.contactInfo?.github && (
            <a href={resume.contactInfo.github} target="_blank" rel="noopener noreferrer" className="template01-contact-item text-blue-600 hover:underline">
              GitHub
            </a>
          )}
          {resume.contactInfo?.website && (
            <a href={resume.contactInfo.website} target="_blank" rel="noopener noreferrer" className="template01-contact-item text-blue-600 hover:underline">
              Website
            </a>
          )}
        </div>
        {resume.profileInfo?.designation && (
          <h2 className="template01-title">{resume.profileInfo.designation}</h2>
        )}
        {resume.profileInfo?.summary && (
          <p className="template01-summary">{resume.profileInfo.summary}</p>
        )}
      </header>

      {/* Work Experience */}
      {resume.workExperiences && resume.workExperiences.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">WORK EXPERIENCE</h3>
          {resume.workExperiences.map((exp, index) => (
            <div key={index} className="template01-experience">
              <div className="template01-experience-header">
                <h4 className="template01-job-title">{exp.position || exp.role || 'Position'}</h4>
                <span className="template01-date">
                  {exp.startDate ? new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Start'} - {exp.endDate ? new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                </span>
              </div>
              <p className="template01-company">{exp.company || 'Company Name'}</p>
              {exp.description && (
                <p className="template01-description">{exp.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {resume.educations && resume.educations.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">EDUCATION</h3>
          {resume.educations.map((edu, index) => (
            <div key={index} className="template01-education">
              <div className="template01-education-header">
                <h4 className="template01-degree">{edu.degree || 'Degree'}</h4>
                <span className="template01-graduation">{edu.endDate ? new Date(edu.endDate).getFullYear() : edu.startDate ? new Date(edu.startDate).getFullYear() : 'Year'}</span>
              </div>
              <p className="template01-institution">{edu.institution || 'Institution Name'}</p>
              {edu.field && <p className="template01-field">Field of Study: {edu.field}</p>}
              {edu.gpa && <p className="template01-gpa">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {resume.skills && resume.skills.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">SKILLS</h3>
          <div className="template01-skills">
            {resume.skills.map((skill, index) => (
              <span key={index} className="template01-skill">
                {typeof skill === 'string' ? skill : (skill.name || 'Skill')}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {resume.projects && resume.projects.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">PROJECTS</h3>
          {resume.projects.map((project, index) => (
            <div key={index} className="template01-project">
              <h4 className="template01-project-name">{project.name || project.title || 'Project Name'}</h4>
              {project.description && (
                <p className="template01-project-description">{project.description}</p>
              )}
              {project.technologies && (
                <p className="template01-project-tech">
                  <strong>Technologies:</strong> {project.technologies}
                </p>
              )}
              {(project.url || project.github || project.liveDemo) && (
                <div className="template01-project-links">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="template01-link">
                      View Project
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="template01-link">
                      GitHub
                    </a>
                  )}
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="template01-link">
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {resume.certifications && resume.certifications.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">CERTIFICATIONS</h3>
          {resume.certifications.map((cert, index) => (
            <div key={index} className="template01-certification">
              <div className="flex items-center gap-2">
                <h4 className="template01-cert-name">{cert.name || cert.title || 'Certification Name'}</h4>
              {cert.url && (
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="template01-link">
                  View Certificate
                </a>
              )}
              </div>
              <p className="template01-cert-issuer">
                {cert.issuer || 'Issuer'} 
                {cert.date && ` - ${new Date(cert.date).toLocaleDateString()}`}
                {cert.year && ` - ${cert.year}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {resume.languages && resume.languages.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">LANGUAGES</h3>
          <div className="template01-languages">
            {resume.languages.map((lang, index) => (
              <div key={index} className="template01-language">
                <strong>{lang.name || 'Language'}:</strong> {lang.proficiency || lang.progress || 'Proficiency'}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interests */}
      {resume.interests && resume.interests.length > 0 && (
        <section className="template01-section">
          <h3 className="template01-section-title">INTERESTS</h3>
          <p className="template01-interests">{resume.interests.join(', ') || 'Your interests...'}</p>
        </section>
      )}
    </div>
  );
};

export default Template01;