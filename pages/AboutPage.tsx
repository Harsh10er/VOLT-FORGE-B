
import React, { useEffect } from 'react';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="prose prose-lg max-w-none text-gray-700 prose-p:text-gray-700 prose-headings:text-black">
        <h1>About VOLTFORGE</h1>
        <p>
          Welcome to VOLTFORGE, your premier destination for all things tech. We are a passionate team of developers, designers, hardware enthusiasts, and gamers dedicated to bringing you the most insightful and up-to-date content in the fast-paced world of technology.
        </p>
        <p>
          Our mission is simple: to forge a community where tech knowledge is accessible, engaging, and inspiring. Whether you're building your first PC, debugging a complex React application, or just want to stay on top of the latest industry news, VOLTFORGE is your trusted source.
        </p>
        <h2>Our Vision</h2>
        <p>
          We believe that technology should empower and excite. From the intricate architecture of a next-gen GPU to the elegant simplicity of a well-written line of code, we find beauty in the details. We strive to de-mystify complex topics, provide honest and thorough reviews, and guide you through the ever-evolving digital landscape.
        </p>
        <h2>The Team</h2>
        <p>
          VOLTFORGE was founded by a group of friends who spent countless hours debating component benchmarks, sharing coding tips, and celebrating the launch of new games and gadgets. We decided to channel that passion into a platform that could be a resource for enthusiasts and professionals alike. Our diverse backgrounds in software engineering, product design, and tech journalism allow us to offer a unique and comprehensive perspective on the industry.
        </p>
        <p>
          Thank you for joining us on this journey. Let's build, create, and explore the future of technology together.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
