import React from 'react';
import { SectionId } from '../types';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-20 bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400">
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-white">Let's collaborate</h3>
            <p className="text-gray-400 leading-relaxed">
              I'm currently available for freelance work and full-time opportunities.
              If you have a project that needs some creative tech solutions, let's talk.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center text-primary">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email me at</p>
                  <a href="mailto:shankhadeepmondal7@gmail.com" className="font-medium hover:text-primary transition-colors">shankhadeepmondal7@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center text-secondary">
                  <MapPin />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Based in</p>
                  <p className="font-medium">Bengaluru, Karnataka</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="bg-card p-8 rounded-2xl border border-gray-800 shadow-xl" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-darker border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-darker border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-darker border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;