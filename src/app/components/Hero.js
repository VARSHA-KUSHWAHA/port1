import React from 'react';
import HeroOrbit from './HeroOrbit';
const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I'm <span>Varsha Kushwaha</span></h1>
            <p> Frontend Developer specializing in React.js and Next.js, currently building secure and scalable fintech applications at SecurePay.</p>
            <div className="hero-buttons">
              <a href="#portfolio" className="btn">View My Work</a>
              <a href="#contact" className="btn btn-outline">Contact Me</a>
            </div>
          </div>
         <HeroOrbit>
  <div className="hero-image-container">
    <img src="/images/imge5.jpg" alt="Varsha Kushwaha" className="hero-image" />
  </div>
</HeroOrbit>
        </div>
      </div>
    </section>
  );
};

export default Hero;