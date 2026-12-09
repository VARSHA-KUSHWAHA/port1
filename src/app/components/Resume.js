import React from 'react';

const Resume = () => {
  const file = '/images/VarshaResume.pdf';

  return (
    <section className="section resume" id="resume">
      <div className="container">
        <div className="section-title">
          <h2>My Resume</h2>
        </div>

        <div className="resume-box">
          <div className="resume-info">
            <div className="resume-icon">
              <i className="fas fa-file-pdf"></i>
            </div>
            <h3>Varsha Kushwaha</h3>
            <p>Frontend Developer | React.js &amp; Next.js</p>

            <div className="resume-actions">
              <a href={file} download className="btn">
                <i className="fas fa-download"></i> Download Resume
              </a>
              <a
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <i className="fas fa-eye"></i> View
              </a>
            </div>
          </div>

          <div className="resume-preview">
            <iframe src={`${file}#toolbar=0&navpanes=0`} title="Resume Preview" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;