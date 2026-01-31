import React from 'react';
import './Template03.css';

const Template03 = ({ resume }) => {
  if (!resume) return null;

  // Get color palette from template or use defaults
  const colorPalette = resume.template?.colorPalette || ['#1e40af', '#3b82f6', '#60a5fa'];
  const primaryColor = colorPalette[0] || '#1e40af';
  const accentColor = colorPalette[1] || '#3b82f6';

  return (
    <div className="template03-container" style={{ '--primary-color': primaryColor, '--accent-color': accentColor }}>
      {/* Header Section - ATS-Friendly Single Column */}
      <header className="template03-header">
        <h1 className="template03-name">
          {resume.profileInfo?.fullName || 'Your Name'}
        </h1>
        <div className="template03-contact">
          {resume.contactInfo?.email && (
            <span className="template03-contact-item">{resume.contactInfo.email}</span>
          )}
          {resume.contactInfo?.phone && (
            <span className="template03-contact-item">{resume.contactInfo.phone}</span>
          )}
          {resume.contactInfo?.location && (
            <span className="template03-contact-item">{resume.contactInfo.location}</span>
          )}
          {resume.contactInfo?.linkedIn && (
            <span className="template03-contact-item">
              <a href={resume.contactInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="template03-link">
                LinkedIn
              </a>
            </span>
          )}
          {resume.contactInfo?.github && (
            <span className="template03-contact-item">
              <a href={resume.contactInfo.github} target="_blank" rel="noopener noreferrer" className="template03-link">
                GitHub
              </a>
            </span>
          )}
          {resume.contactInfo?.website && (
            <span className="template03-contact-item">
              <a href={resume.contactInfo.website} target="_blank" rel="noopener noreferrer" className="template03-link">
                Website
              </a>
            </span>
          )}
        </div>
        {resume.profileInfo?.designation && (
          <h2 className="template03-title">{resume.profileInfo.designation}</h2>
        )}
        {resume.profileInfo?.summary && (
          <div className="template03-summary-section">
            <h3 className="template03-summary-title">PROFESSIONAL SUMMARY</h3>
            <p className="template03-summary">{resume.profileInfo.summary}</p>
          </div>
        )}
      </header>

      {/* Work Experience - Single Column ATS-Friendly */}
      {resume.workExperiences && resume.workExperiences.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">PROFESSIONAL EXPERIENCE</h3>
          {resume.workExperiences.map((exp, index) => (
            <div key={index} className="template03-experience">
              <div className="template03-experience-header">
                <div>
                  <h4 className="template03-job-title">{exp.position || exp.role || 'Position'}</h4>
                  <p className="template03-company">{exp.company || 'Company Name'}</p>
                </div>
                <span className="template03-date">
                  {exp.startDate ? new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Start'} - {exp.endDate ? new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                </span>
              </div>
              {exp.description && (
                <p className="template03-description">{exp.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education - Single Column ATS-Friendly */}
      {resume.educations && resume.educations.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">EDUCATION</h3>
          {resume.educations.map((edu, index) => (
            <div key={index} className="template03-education">
              <div className="template03-education-header">
                <div>
                  <h4 className="template03-degree">{edu.degree || 'Degree'}</h4>
                  <p className="template03-institution">{edu.institution || 'Institution Name'}</p>
                </div>
                <span className="template03-year">
                  {edu.endDate ? new Date(edu.endDate).getFullYear() : edu.startDate ? new Date(edu.startDate).getFullYear() : 'Year'}
                </span>
              </div>
              {edu.field && <p className="template03-field">Field of Study: {edu.field}</p>}
              {edu.gpa && <p className="template03-gpa">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills - Single Column ATS-Friendly */}
      {resume.skills && resume.skills.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">TECHNICAL SKILLS</h3>
          <div className="template03-skills">
            {resume.skills.map((skill, index) => (
              <span key={index} className="template03-skill">
                {typeof skill === 'string' ? skill : (skill.name || 'Skill')}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects - Single Column ATS-Friendly */}
      {resume.projects && resume.projects.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">PROJECTS</h3>
          {resume.projects.map((project, index) => (
            <div key={index} className="template03-project">
              <h4 className="template03-project-title">{project.name || project.title || 'Project Name'}</h4>
              {project.description && (
                <p className="template03-project-description">{project.description}</p>
              )}
              {project.technologies && (
                <p className="template03-project-tech">
                  <strong>Technologies:</strong> {project.technologies}
                </p>
              )}
              {(project.url || project.github || project.liveDemo) && (
                <div className="template03-project-links">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="template03-link">
                      View Project
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="template03-link">
                      GitHub
                    </a>
                  )}
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="template03-link">
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Certifications - Single Column ATS-Friendly */}
      {resume.certifications && resume.certifications.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">CERTIFICATIONS</h3>
          {resume.certifications.map((cert, index) => (
            <div key={index} className="template03-certification">
              <h4 className="template03-cert-name">{cert.name || cert.title || 'Certification Name'}</h4>
              <p className="template03-cert-issuer">
                {cert.issuer || 'Issuing Organization'}
                {cert.date && ` - ${new Date(cert.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
                {cert.year && ` - ${cert.year}`}
              </p>
              {cert.url && (
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="template03-link">
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Languages - Single Column ATS-Friendly */}
      {resume.languages && resume.languages.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">LANGUAGES</h3>
          <div className="template03-languages">
            {resume.languages.map((lang, index) => (
              <div key={index} className="template03-language">
                <strong>{lang.name || 'Language'}:</strong> {lang.proficiency || lang.progress || 'Proficiency Level'}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interests - Single Column ATS-Friendly */}
      {resume.interests && resume.interests.length > 0 && (
        <section className="template03-section">
          <h3 className="template03-section-title">INTERESTS</h3>
          <p className="template03-interests">{resume.interests.join(', ')}</p>
        </section>
      )}
    </div>
  );
};

export default Template03;
