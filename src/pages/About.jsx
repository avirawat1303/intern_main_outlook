import React from 'react'
import './Page.css'

const About = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>About</h1>
      </div>
      <div className="page-content">
        <div className="about-view">
          <div className="about-section">
            <h2>Outlook UI Clone</h2>
            <p className="about-description">
              A modern web application built with React that replicates the Microsoft Outlook interface 
              with enhanced features and functionality.
            </p>
          </div>

          <div className="about-section">
            <h3>Key Features</h3>
            <ul className="feature-list">
              <li>📧 Email management with folder organization</li>
              <li>📅 Calendar integration and event management</li>
              <li>👥 Contact management and address book</li>
              <li>✅ Task tracking and to-do lists</li>
              <li>🎥 Video tutorials and learning resources</li>
              <li>🔗 Integrated applications and tools</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>Technologies Used</h3>
            <div className="tech-grid">
              <div className="tech-item">
                <h4>Frontend</h4>
                <ul>
                  <li>React 18</li>
                  <li>React Router</li>
                  <li>Tailwind CSS</li>
                  <li>React Icons</li>
                </ul>
              </div>
              <div className="tech-item">
                <h4>Backend</h4>
                <ul>
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>Supabase</li>
                  <li>JWT Authentication</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h3>Version Information</h3>
            <div className="version-info">
              <p><strong>Version:</strong> 1.0.0</p>
              <p><strong>Last Updated:</strong> January 2025</p>
              <p><strong>Developer:</strong> Outlook Clone Team</p>
            </div>
          </div>

          <div className="about-section">
            <h3>Contact & Support</h3>
            <div className="contact-info">
              <p>For support and inquiries, please contact:</p>
              <p>📧 support@outlook-clone.com</p>
              <p>🌐 www.outlook-clone.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
