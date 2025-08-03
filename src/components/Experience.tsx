import React from 'react';
import { Calendar, MapPin, Building } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Full Stack Developer',
      company: ' IntegraMinds',
      location: 'Mathura, UP',
      period: '2025 - Present',
      description: 'Collaborated with cross-functional teams to design and implement RESTful APIs using Node.js and Express, ensuring seamless integration with MySQL/MongoDB databases.',
      achievements: [
        'Designed and maintained high-performance, responsive web applications using React, JavaScript (ES6+), HTML5,and modern CSS frameworks.',
        'Proactively adopted cutting-edge tools and front-end technologies to enhance development workflows, performance,and scalability.',
        'Delivered clean, maintainable code while adapting swiftly to evolving project scopes in agile, fast-paced environments.',
      ],
    },
    
  ];

  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Experience
          </h2>
          <p className="text-lg text-gray-300">
            My professional journey and key achievements
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400"></div>
            
            {experiences.map((experience, index) => (
              <div key={index} className="relative mb-12 pl-20">
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                
                <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition-colors duration-200">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-xl font-semibold text-blue-400">
                      {experience.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-gray-400 text-sm">
                      <Calendar size={14} />
                      <span>{experience.period}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-4">
                    <div className="flex items-center space-x-2 text-gray-300">
                      <Building size={16} />
                      <span>{experience.company}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400">
                      <MapPin size={16} />
                      <span>{experience.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {experience.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-200">Key Achievements:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="text-sm">
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;