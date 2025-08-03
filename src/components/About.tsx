import React from 'react';
import { User, Code, Palette, Coffee } from 'lucide-react';

const About = () => {
  return (
    <section
  id="about"
  className="py-20 bg-cover bg-center bg-no-repeat relative"
  style={{
    backgroundImage: "url('https://th.bing.com/th/id/R.759e79988958d8231e20b326023bf54a?rik=6ZxV4RTmc3MqwQ&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2ff%2f8%2f0%2f1353989-beautiful-web-wallpaper-1920x1080.jpg&ehk=IAecvhArMaMEM8NGfsTdY7oNIch9wZ8jsh5XAECovsA%3d&risl=&pid=ImgRaw&r=0')",
  }}
>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            About Me
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
          A passionate and dedicated Computer Science Engineering (CSE) student at GLA University with a strong foundation in programming, web development, and database management. Proficient in languages like Python, C++, Core Java ,SQL. Skilled in web technologies including HTML, CSS, and JavaScript with practical experience in data structures and algorithms (DSA). Adept at working with tools like Microsoft Excel, PowerPoint, and Word, and knowledgeable in operating systems and computer networking. Committed to continuous learning and applying my technical skills to solve complex challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-500 rounded-lg">
                <User size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Who I Am</h3>
                <p className="text-gray-300">
                A passionate Computer Science student and aspiring full-stack developer who believes 
                in writing clean, scalable code and building meaningful solutions.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-purple-500 rounded-lg">
                <Code size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">What I Do</h3>
                <p className="text-gray-300">
                I specialize in full-stack development with expertise in React, Node.js, JavaScript, 
                and modern web technologies like MongoDB and Express.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-pink-500 rounded-lg">
                <Palette size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">How I Work</h3>
                <p className="text-gray-300">
                I approach every project with curiosity, attention to detail, and a mindset of continuous 
                learning, while delivering practical, user-focused outcomes.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-700 rounded-lg p-8">
            <h3 className="text-2xl font-semibold mb-6 text-center">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-300">Location:</span>
                <span>Mathura, UP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Experience:</span>
                <span>Full Stack Intern (Jan 2025 – Present)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Education:</span>
                <span>	B.Tech in Computer Science (2022 – 2026)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Languages:</span>
                <span>English, Hindi</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Coffee Consumed:</span>
                <div className="flex items-center space-x-1">
                  <Coffee size={16} />
                  <span>∞</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;