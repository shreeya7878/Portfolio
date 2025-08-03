import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'SolarCast',
      description: 'Developed a machine learning model using Random Forest to predict solar radiation based on weather data with high accuracy and insightful visualizations.',
      image: 'https://miro.medium.com/v2/resize:fit:2000/1*5A6fbYQxfvTeEBufSfZB3g.jpeg',
      tags: ['ML', 'Python', 'Random Forest', 'Pandas','Matplotlib','Seaborn'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      title: 'InnSync',
      description: 'A full-stack room booking and management system with role-based access control for Admin, Receptionist, Housekeeping, Guests, and Managers. Includes real-time room availability, automated billing, and secure payments.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90ZWwlMjBib29raW5nfGVufDB8fDB8fHww',
      tags: ['HTML', 'CSS', 'Javascript Bootstrap', 'React',' Node.js'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
  ];

  return (
    <section
  id="projects"
  className="py-20 bg-cover bg-center bg-no-repeat relative"
  style={{
    backgroundImage: "url('https://th.bing.com/th/id/R.759e79988958d8231e20b326023bf54a?rik=6ZxV4RTmc3MqwQ&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2ff%2f8%2f0%2f1353989-beautiful-web-wallpaper-1920x1080.jpg&ehk=IAecvhArMaMEM8NGfsTdY7oNIch9wZ8jsh5XAECovsA%3d&risl=&pid=ImgRaw&r=0')",
  }}
>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-300">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
  {projects.map((project, index) => (
    <div
      key={index}
      className="w-full sm:w-[80%] md:w-[45%] lg:w-[40%] xl:w-[32%] bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3 text-blue-400">
          {project.title}
        </h3>
        <p className="text-gray-300 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-2 py-1 bg-gray-700 text-xs rounded-full text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex space-x-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
          >
            <ExternalLink size={16} />
            <span>Live Demo</span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-400 hover:text-gray-300 transition-colors duration-200"
          >
            <Github size={16} />
            <span>Code</span>
          </a>
        </div>
      </div>
    </div>
  ))}
</div>

      </div>
    </section>
  );
};

export default Projects;