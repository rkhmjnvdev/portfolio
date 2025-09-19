import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import '../assets/styles/main.css';

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 95 },
    { name: 'CSS/Tailwind', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'UI/UX Design', level: 75 }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900/50 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {t.about.title}
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur opacity-20"></div>
            <div className="relative bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {t.about.description}
              </p>
              
              <h3 className="text-xl font-semibold text-white mb-6">{t.about.skills}</h3>
              
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-indigo-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000 ease-out group-hover:from-indigo-400 group-hover:to-purple-400"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10">
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-indigo-500 transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-3xl mb-2">
                      {item === 1 && '🚀'}
                      {item === 2 && '💡'}
                      {item === 3 && '🎨'}
                      {item === 4 && '⚡'}
                    </div>
                    <h4 className="text-white font-semibold mb-1">
                      {item === 1 && 'Fast'}
                      {item === 2 && 'Creative'}
                      {item === 3 && 'Modern'}
                      {item === 4 && 'Efficient'}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {item === 1 && 'Lightning fast performance'}
                      {item === 2 && 'Innovative solutions'}
                      {item === 3 && 'Cutting-edge design'}
                      {item === 4 && 'Optimized workflows'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;