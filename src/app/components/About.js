import React from 'react';

const skills = [
  {
    category: 'Frontend',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Material UI (MUI)',
      'ShadCN UI',
    ],
  },
  {
    category: 'Database',
    items: ['MongoDB (Basic)'],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
        </div>
        <div className="about-content">
          <div className="about-image-wrapper">
            <img
              src="/images/imge5.jpg"
              alt="About Me"
              className="about-circle-image"
            />
          </div>

          <div className="about-text">
            <h3>Frontend Developer</h3>
            <p>
              I am a Computer Science graduate and Frontend Developer with
              hands-on experience building responsive web applications using
              React.js and Next.js. I focus on writing clean, reusable code and
              creating user-friendly interfaces.
            </p>
            <p>
              I started my journey with an internship at Ypsilon IT Solutions,
              where I worked on real-world projects using the MERN stack.
              Currently, I am working at SecurePay, building secure and scalable
              fintech applications, with a long-term goal of growing into a
              Full-Stack Developer.
            </p>

            <div className="skills" id="skills">
              {skills.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h4 className="skill-category">{group.category}</h4>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span className="skill-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;