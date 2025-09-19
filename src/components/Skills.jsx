import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import '../assets/styles/main.css';

const Skills = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const skillCategories = {
    frontend: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Sass'],
    backend: ['Node.js', 'Python', 'Django',  'PostgreSQL',, 'REST APIs','Express'],
    tools: ['Git', 'Github', 'Pixso', 'Figma','Bootstrap', 'Vite', ]
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/10 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {t.skills.title}
          </span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div
              key={category}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-indigo-500 transition-all duration-300 hover:scale-105"
            >
              <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                {t.skills[category]}
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-gray-700/50 rounded-lg p-3 text-center hover:bg-gray-700 transition-colors duration-300 group"
                  >
                    <span className="text-gray-300 group-hover:text-white transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;