import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profiell.jpeg';

const About = () => {
  return (
    <section
      id="about" className="py-6 px-2 md:px-6 lg:px-16 font-sans mt-4 md:mt-8 lg:mt-12"
    >
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-2">
        {/* Left Side */}
        <div className="md:w-1/2 max-w-xl text-center md:text-left flex flex-col justify-center items-center md:items-start mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Onkar Godase
          </h2>
          {/* Skills Heading with Typing Effect */}
          <div className="flex flex-col items-center md:items-start w-full mb-6">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">I am a</span>
            <span className="block mt-1 text-2xl sm:text-3xl md:text-4xl font-bold text-[#8245ec] min-h-[2.5rem]">
              <TypeAnimation
                sequence={[
                  'Full-Stack Developer', 2000,
                  'Backend Developer', 2000,
                  'Software Engineer', 2000,
                  '', 500
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                speed={50}
                style={{ color: '#8245ec' }}
              />
            </span>
          </div>
          {/* About Me Paragraph */}
          <p className="mb-6 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg">
            Full-Stack Developer building scalable MERN applications, backend services, and cloud-powered features. Hands-on with Go, AWS Lambda, structured logging, REST APIs, and Generative AI. Building skills in Agentic AI.
          </p>
          <p className="mb-6 rounded-xl border border-purple-400/30 bg-purple-500/10 px-4 py-3 text-sm font-medium text-purple-200">
            Seeking backend, full-stack, or cloud engineering opportunities, including internships and full-time roles.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="https://drive.google.com/file/d/1mA02apm9JWh6WY1ezJVHO-GQMA2-KuTu/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center rounded-full px-7 py-3 text-base font-bold text-white shadow-lg transition duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
              }}
            >
              VIEW RESUME
            </a>
            <a
              href="#contact"
              className="inline-flex justify-center rounded-full border border-purple-400/60 px-7 py-3 text-base font-semibold text-white transition hover:bg-purple-500/15"
            >
              Contact for referral
            </a>
          </div>
          
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end items-center">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[28rem] md:h-[28rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Onkar Godase"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
