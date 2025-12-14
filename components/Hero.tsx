import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { DEV_NAME, DEV_ROLE, DEV_TAGLINE } from '../constants';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    document.getElementById(SectionId.PROJECTS)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HERO} className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-[100px] -z-10"></div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-primary font-medium tracking-wide text-lg">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              {DEV_NAME}
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-400">
              {DEV_ROLE}
            </h2>
          </div>
          
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            {DEV_TAGLINE}
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={scrollToProjects}
              className="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-full font-semibold transition-all flex items-center gap-2 shadow-lg shadow-primary/25"
            >
              View Projects <ArrowRight size={20} />
            </button>
            
            <div className="flex items-center gap-4 px-4">
              <a href="#" className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all">
                <Github size={24} />
              </a>
              <a href="#" className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all">
                <Linkedin size={24} />
              </a>
              <a href="mailto:shankhadeepmondal7@gmail.com" className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
           {/* Abstract code visual or placeholder illustration */}
           <div className="relative z-10 bg-gradient-to-tr from-gray-800 to-gray-900 p-1 rounded-2xl rotate-3 shadow-2xl border border-gray-700">
             <div className="bg-darker rounded-xl overflow-hidden p-6 h-[400px] flex flex-col">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 font-mono text-sm text-gray-300 space-y-2 overflow-hidden opacity-80">
                  <p><span className="text-purple-400">const</span> <span className="text-blue-400">dev</span> = <span className="text-purple-400">new</span> <span className="text-yellow-300">Shankhadeep</span>();</p>
                  <p><span className="text-blue-400">dev</span>.<span className="text-yellow-300">stack</span> = [</p>
                  <p className="pl-4">"MERN", "Docker", "Kubernetes", "GenAI"</p>
                  <p>];</p>
                  <p><span className="text-blue-400">dev</span>.<span className="text-yellow-300">location</span> = <span className="text-green-400">"Bengaluru, IN"</span>;</p>
                  <br />
                  <p><span className="text-gray-500">// Integrating LLM models...</span></p>
                  <p><span className="text-blue-400">await</span> <span className="text-blue-400">Gemini</span>.<span className="text-yellow-300">connect</span>();</p>
                  <p className="text-green-400 animate-pulse">System online.</p>
                </div>
             </div>
           </div>
           {/* Back decoration */}
           <div className="absolute top-10 left-10 w-full h-full border-2 border-gray-700 rounded-2xl -z-10 -rotate-3"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;