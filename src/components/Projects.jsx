import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import AvenueLogo from '../assets/avenue-logo.png';
import CineVerse from '../assets/CineVerse.png';
import todo from '../assets/todo.png';
import Weatherio from '../assets/weatherio.png';
import Ecommerce from '../assets/e-commerce.png';
import ThoughtSpace from '../assets/thoughtspace.png';
const Projects = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const projects = [
    {
      title: 'Avenue FastFood ',
      description: 'Avenue Fastfood – a simple and modern web app for exploring menus, adding items to the cart, and placing orders.',
      image: AvenueLogo,
      tags: ['React', 'Vite', 'JavaScript'],
      demo: 'https://avenue-fastfood.vercel.app/',
      github: '#'
    },
    {
      title: 'CineVerse',
      description: 'Movie Website – a platform to browse movies, explore details, and enjoy a user-friendly interface, built with React and JavaScript.',
      image: CineVerse,
      tags: ['HTML', 'JavaScript', 'Tailwind'],
      demo: '#',
      github: '#'
    },
    {
      title: 'ThoughtSpace',
      description: 'ThoughtSpace is a clean and modern blog platform for sharing ideas and stories',
      image: ThoughtSpace,
      tags: ['JavaScript', 'API', 'Chart.js'],
      demo: 'https://thoughtspace-nzz.vercel.app/',
      github: '#'
    },
     {
      title: 'UrbanCart online-shopping.',
      description: 'Modern e-commerce solution with React and Node.js',
      image: Ecommerce,
      tags: ['React', 'Node.js', 'MongoDB'],
      demo: 'https://urban-cart-seven.vercel.app/',
      github: '#'
    },
    {
      title: 'To do App',
      description: 'A simple task management app to create, edit, and track daily tasks with an intuitive interface',
      image: todo,
      tags: ['Vue.js', 'Firebase', 'Tailwind'],
      demo: 'https://to-do-app-bynezz0.vercel.app/',
      github: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with interactive maps of Uzbekistan',
      image: Weatherio,
      tags: ['JavaScript', 'HTML5', 'CSS3'],
      demo: 'https://nz-weatherio.vercel.app/',
      github: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900/50 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {t.projects.title}
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-indigo-500 transition-all duration-300 hover:scale-105 project-card"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className=" cart-image w-400px h-500px object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-indigo-600/20 text-indigo-400 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <a
                    href={project.demo}
                    className="btn btn-primary flex-1 text-center"
                  >
                    {t.projects.demo}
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