import React from 'react';
import './Template02.css';

const Template02 = ({ resume }) => {
  if (!resume) return null;

  // Get color palette from template or use defaults
  const colorPalette = resume.template?.colorPalette || ['#2563eb', '#1e40af', '#1e3a8a'];
  const primaryColor = colorPalette[0] || '#2563eb';
  const secondaryColor = colorPalette[1] || '#1e40af';

  return (
    <div className="template02-container" style={{ '--primary-color': primaryColor, '--secondary-color': secondaryColor }}>
      {/* Header Section - ATS-Friendly Single Column */}
      <header className="template02-header">
        <h1 className="template02-name">
          {resume.profileInfo?.fullName || 'Your Name'}
        </h1>
        <div className="template02-contact">
          {resume.contactInfo?.email && (
            <span className="template02-contact-item">{resume.contactInfo.email}</span>
          )}
          {resume.contactInfo?.phone && (
            <span className="template02-contact-item">{resume.contactInfo.phone}</span>
          )}
          {resume.contactInfo?.location && (
            <span className="template02-contact-item">{resume.contactInfo.location}</span>
          )}
          {resume.contactInfo?.linkedIn && (
            <span className="template02-contact-item">
              <a href={resume.contactInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="template02-link">
                LinkedIn
              </a>
            </span>
          )}
          {resume.contactInfo?.github && (
            <span className="template02-contact-item">
              <a href={resume.contactInfo.github} target="_blank" rel="noopener noreferrer" className="template02-link">
                GitHub
              </a>
            </span>
          )}
          {resume.contactInfo?.website && (
            <span className="template02-contact-item">
              <a href={resume.contactInfo.website} target="_blank" rel="noopener noreferrer" className="template02-link">
                Website
              </a>
            </span>
          )}
        </div>
        {resume.profileInfo?.designation && (
          <h2 className="template02-title">{resume.profileInfo.designation}</h2>
        )}
        {resume.profileInfo?.summary && (
          <p className="template02-summary">{resume.profileInfo.summary}</p>
        )}
      </header>

      {/* Work Experience - Single Column */}
      {resume.workExperiences && resume.workExperiences.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">PROFESSIONAL EXPERIENCE</h3>
          {resume.workExperiences.map((exp, index) => (
            <div key={index} className="template02-experience">
              <div className="template02-experience-header">
                <div>
                  <h4 className="template02-job-title">{exp.position || exp.role || 'Position'}</h4>
                  <p className="template02-company">{exp.company || 'Company Name'}</p>
                </div>
                <span className="template02-date">
                  {exp.startDate ? new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Start'} - {exp.endDate ? new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
                </span>
              </div>
              {exp.description && (
                <p className="template02-description">{exp.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education - Single Column */}
      {resume.educations && resume.educations.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">EDUCATION</h3>
          {resume.educations.map((edu, index) => (
            <div key={index} className="template02-education">
              <div className="template02-education-header">
                <div>
                  <h4 className="template02-degree">{edu.degree || 'Degree'}</h4>
                  <p className="template02-institution">{edu.institution || 'Institution Name'}</p>
                </div>
                <span className="template02-graduation">
                  {edu.endDate ? new Date(edu.endDate).getFullYear() : edu.startDate ? new Date(edu.startDate).getFullYear() : 'Year'}
                </span>
              </div>
              {edu.field && <p className="template02-field">Field of Study: {edu.field}</p>}
              {edu.gpa && <p className="template02-gpa">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills - Single Column */}
      {resume.skills && resume.skills.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">TECHNICAL SKILLS</h3>
          <div className="template02-skills">
            {resume.skills.map((skill, index) => (
              <span key={index} className="template02-skill">
                {typeof skill === 'string' ? skill : (skill.name || 'Skill')}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects - Single Column */}
      {resume.projects && resume.projects.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">PROJECTS</h3>
          {resume.projects.map((project, index) => (
            <div key={index} className="template02-project">
              <h4 className="template02-project-name">{project.name || project.title || 'Project Name'}</h4>
              {project.description && (
                <p className="template02-project-description">{project.description}</p>
              )}
              {project.technologies && (
                <p className="template02-project-tech">
                  <strong>Technologies:</strong> {project.technologies}
                </p>
              )}
              {(project.url || project.github || project.liveDemo) && (
                <div className="template02-project-links">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="template02-link">
                      View Project
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="template02-link">
                      GitHub
                    </a>
                  )}
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="template02-link">
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Certifications - Single Column */}
      {resume.certifications && resume.certifications.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">CERTIFICATIONS</h3>
          {resume.certifications.map((cert, index) => (
            <div key={index} className="template02-certification">
              <h4 className="template02-cert-name">{cert.name || cert.title || 'Certification Name'}</h4>
              <p className="template02-cert-issuer">
                {cert.issuer || 'Issuing Organization'}
                {cert.date && ` - ${new Date(cert.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
                {cert.year && ` - ${cert.year}`}
              </p>
              {cert.url && (
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="template02-link">
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Languages - Single Column */}
      {resume.languages && resume.languages.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">LANGUAGES</h3>
          <div className="template02-languages">
            {resume.languages.map((lang, index) => (
              <div key={index} className="template02-language">
                <strong>{lang.name || 'Language'}:</strong> {lang.proficiency || lang.progress || 'Proficiency Level'}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interests - Single Column */}
      {resume.interests && resume.interests.length > 0 && (
        <section className="template02-section">
          <h3 className="template02-section-title">INTERESTS</h3>
          <p className="template02-interests">{resume.interests.join(', ')}</p>
        </section>
      )}
    </div>
  );
};

export default Template02;
