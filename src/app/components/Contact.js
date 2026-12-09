import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState('');

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    setStatus('');

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to send message');
    }

    setStatus('Message sent successfully!');

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

  } catch (error) {
    console.error('Contact API Error:', error);
    setStatus(error.message || 'Something went wrong!');
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="section contact" id="contact">
      <style>{`
        .section.contact {
          padding: 60px 20px;
        }

        .contact-content {
          display: flex;
          flex-wrap: wrap;
          gap: 40px;
        }

        .contact-info,
        .contact-form {
          flex: 1;
          min-width: 300px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
        }

        .contact-icon {
          font-size: 20px;
          color: #007BFF;
          margin-right: 10px;
        }

        .contact-text h4 {
          margin: 0 0 5px;
        }

        .social-links a {
          margin-right: 15px;
          font-size: 18px;
          color: #333;
        }

        .social-links a:hover {
          color: #007BFF;
        }

        .form-group {
          position: relative;
          margin-bottom: 20px;
        }

        .form-group.with-icon input,
        .form-group.with-icon textarea {
          width: 100%;
          padding: 10px 10px 10px 40px;
          border: 1px solid #ccc;
          border-radius: 5px;
        }

        .form-group .icon {
          position: absolute;
          top: 50%;
          left: 12px;
          transform: translateY(-50%);
          color: #007BFF;
          pointer-events: none;
          font-size: 16px;
        }

        textarea {
          resize: vertical;
          min-height: 100px;
        }

        .btn {
          padding: 10px 20px;
          background-color: #007BFF;
          border: none;
          color: #fff;
          font-weight: bold;
          border-radius: 4px;
          cursor: pointer;
          width: auto;
        }

        .btn:hover {
          background-color: #333;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .contact-content {
            flex-direction: column;
            gap: 20px;
          }

          .contact-info,
          .contact-form {
            min-width: 100%;
          }

          .btn {
            width: 100%;
          }

          .contact-item {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-title">
          <h2>Get In Touch</h2>
        </div>

        <div className="contact-content">
          {/* Left: Contact Info */}
          <div className="contact-info">
            <h3>Contact Information</h3>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <a href="mailto:kushwahavarsha15@email.com">
                    kushwahavarsha15@email.com
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <a href="tel:7024947273">+91 7024947273</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <p>Delhi, India</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a
                href="https://linkedin.com/in/varsha-kushwaha-a7071326b/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="https://github.com/VARSHA-KUSHWAHA"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form">
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group with-icon">
                <i className="fas fa-user icon"></i>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group with-icon">
                <i className="fas fa-envelope icon"></i>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group with-icon">
                <i className="fas fa-tag icon"></i>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group with-icon">
                <i className="fas fa-comment icon"></i>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
  type="submit"
  className="btn"
  disabled={loading}
>
  {loading ? 'Sending...' : 'Send Message'}
</button>

{status && (
  <p style={{ marginTop: '15px' }}>
    {status}
  </p>
)}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
