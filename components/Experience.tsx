import React from 'react';
import { EXPERIENCE } from '../constants';
import { SectionId } from '../types';
import { Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id={SectionId.EXPERIENCE} className="py-20 bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {EXPERIENCE.map((job, index) => (
              <div key={job.id} className="relative pl-8 md:pl-0">
                {/* Timeline Line */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-800 -translate-x-1/2"></div>
                
                <div className={`md:flex items-center justify-between gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 mt-1.5 md:mt-0 ring-4 ring-dark"></div>

                  {/* Content */}
                  <div className="md:w-1/2 mb-8 md:mb-0">
                    <div className={`bg-card p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-all ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      <div className={`flex items-center gap-2 mb-2 text-primary font-semibold ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                        <Briefcase size={16} />
                        <span>{job.period}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white">{job.role}</h3>
                      <h4 className="text-lg text-gray-400 mb-4">{job.company}</h4>
                      <ul className={`space-y-2 text-gray-400 text-sm ${index % 2 === 0 ? 'md:items-start' : 'md:items-end flex flex-col'}`}>
                        {job.description.map((desc, i) => (
                          <li key={i} className="leading-relaxed">{desc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Spacer for the other side */}
                  <div className="md:w-1/2"></div>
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
