import React from 'react';
import { SKILLS } from '../constants';
import { SectionId } from '../types';
import { Cpu, Globe, Server, Terminal } from 'lucide-react';

const About: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Frontend': return <Globe className="text-primary" />;
      case 'Backend': return <Server className="text-secondary" />;
      case 'AI / ML': return <Cpu className="text-purple-500" />;
      default: return <Terminal className="text-orange-500" />;
    }
  };

  return (
    <section id={SectionId.ABOUT} className="py-20 bg-darker relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me & Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            I'm a passionate developer who bridges the gap between clean, efficient code and cutting-edge AI technologies. 
            Here is the tech stack I work with.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((category) => (
            <div key={category.name} className="bg-card p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors group">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                  {getIcon(category.name)}
                </div>
                <h3 className="text-xl font-semibold text-gray-100">{category.name}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full border border-gray-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
