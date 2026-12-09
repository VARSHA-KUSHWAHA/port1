'use client'; // Next.js App Router mein zaroori hai (hooks use ho rahe hain)

import React, { useState, useEffect } from 'react';

const services = [
  {
    id: 1,
    icon: 'fas fa-laptop-code',
    title: 'Frontend Development',
    text: 'Building responsive and interactive user interfaces using React.js, Next.js, HTML5, CSS3, and modern JavaScript.',
  },
  {
    id: 2,
    icon: 'fas fa-mobile-alt',
    title: 'Responsive Design',
    text: 'Creating websites that work perfectly on all devices, from desktop to mobile, with a mobile-first approach.',
  },
  
  {
    id: 3,
    icon: 'fas fa-code',
    title: 'Next.js Applications',
    text: 'Building fast, SEO-friendly applications with server-side rendering, routing, and optimized performance.',
  },
  {
    id: 4,
    icon: 'fas fa-plug',
    title: 'API Integration',
    text: 'Connecting frontend with REST APIs built on Node.js and Express.js, with MongoDB for data storage.',
  },
  {
    id: 5,
    icon: 'fas fa-bolt',
    title: 'Performance Optimization',
    text: 'Improving load time and user experience with code splitting, lazy loading, and clean reusable components.',
  },
  {
    id: 6,
    icon: 'fas fa-paint-brush',
    title: 'UI/UX Implementation',
    text: 'Translating design mockups into functional, pixel-perfect web applications with attention to detail.',
  },
];

const Services = () => {
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(3);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, services.length - perView);

  // Screen size ke hisaab se cards ki sankhya
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w < 768 ? 1 : w < 992 ? 2 : 3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Resize ke baad index out of range na ho
  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  const prev = () => setCurrent((c) => (c <= 0 ? maxIndex : c - 1));
  const next = () => setCurrent((c) => (c >= maxIndex ? 0 : c + 1));

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-title">
          <h2>What I Do</h2>
        </div>

        <div
          className="services-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button className="slider-arrow left-arrow" onClick={prev} aria-label="Previous">
            <i className="fas fa-chevron-left"></i>
          </button>

          <div className="slider-viewport">
            <div
              className="slider-track"
              style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
            >
              {services.map((s) => (
                <div
                  className="slider-slide"
                  key={s.id}
                  style={{ flex: `0 0 ${100 / perView}%` }}
                >
                  <div className="service-card">
                    <div className="service-icon">
                      <i className={s.icon}></i>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="slider-arrow right-arrow" onClick={next} aria-label="Next">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        <div className="slider-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              className={`slider-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;