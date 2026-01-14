import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { GeminiConsultant } from './components/GeminiConsultant';
import { Project } from './types';
import { ArrowRight, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';

// Sample data mimicking the high-end feel
const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Void Residence',
    category: 'Residential',
    year: '2024',
    description: 'A monolithic concrete structure in Seoul.',
    imageUrl: 'https://picsum.photos/seed/arch1/1600/1200'
  },
  {
    id: '2',
    title: 'Aether Gallery',
    category: 'Commercial',
    year: '2023',
    description: 'Art gallery space focusing on light and shadow.',
    imageUrl: 'https://picsum.photos/seed/arch2/1200/1600'
  },
  {
    id: '3',
    title: 'Monochrome Flagship',
    category: 'Retail',
    year: '2025',
    description: 'Minimalist retail experience.',
    imageUrl: 'https://picsum.photos/seed/arch3/1200/1600'
  },
  {
    id: '4',
    title: 'Silent Office',
    category: 'Workspace',
    year: '2024',
    description: 'Productivity through reduction.',
    imageUrl: 'https://picsum.photos/seed/arch4/1600/900'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main>
        {/* Section 1: Hero with Spline */}
        <section className="h-screen w-full">
          <Hero />
        </section>

        {/* Section 2: Manifesto / Typography Heavy */}
        <section id="philosophy" className="relative w-full py-24 md:py-40 border-b border-neutral-900 bg-black z-10">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-8xl font-bold uppercase leading-[0.9] tracking-tighter mb-12 max-w-5xl">
              We design silence <br />
              <span className="text-neutral-500">in a noisy world.</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-8 md:gap-24 items-start">
              <div className="md:w-1/3">
                <p className="text-sm md:text-base text-neutral-400 uppercase tracking-widest leading-relaxed">
                  Shiningi Studio approaches interior architecture through the lens of reduction. We strip away the non-essential to reveal the soul of the structure.
                </p>
              </div>
              <div className="md:w-1/3">
                <p className="text-sm md:text-base text-white leading-relaxed">
                  Our method is rooted in brutalism and modern minimalism. We believe that raw materials—concrete, steel, light—speak a language more profound than decoration. Every line is intentional; every void is calculated.
                </p>
                <button className="mt-8 flex items-center gap-2 text-sm uppercase tracking-widest border-b border-white pb-1 hover:text-neutral-400 hover:border-neutral-400 transition-colors">
                  Read our full manifesto <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Project Grid (Reference Style) */}
        <section id="work" className="bg-black py-12">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Featured Project - Full Width */}
              <div className="col-span-1 md:col-span-2 mb-8">
                <h3 className="text-[10vw] md:text-[12vw] leading-none font-bold uppercase opacity-10 tracking-tighter absolute select-none pointer-events-none z-0 transform -translate-y-1/3">
                  Selected
                </h3>
                <ProjectCard project={PROJECTS[0]} fullWidth />
              </div>

              {/* Grid Projects */}
              <ProjectCard project={PROJECTS[1]} />
              <ProjectCard project={PROJECTS[2]} />
              
              {/* Wide Project */}
              <div className="col-span-1 md:col-span-2 mt-8">
                <ProjectCard project={PROJECTS[3]} fullWidth />
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Studio / Services */}
        <section id="studio" className="bg-neutral-900 py-32 text-center md:text-left">
           <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <img 
                  src="https://picsum.photos/seed/studio/800/1000" 
                  alt="Studio Interior" 
                  className="w-full h-[600px] object-cover grayscale"
                />
              </div>
              <div className="space-y-12">
                 <div className="border-t border-neutral-700 pt-8">
                    <h4 className="text-xl font-bold uppercase mb-4">Architecture</h4>
                    <p className="text-neutral-400 text-sm">Full scale renovation, structural planning, and spatial optimization.</p>
                 </div>
                 <div className="border-t border-neutral-700 pt-8">
                    <h4 className="text-xl font-bold uppercase mb-4">Interior Design</h4>
                    <p className="text-neutral-400 text-sm">Material selection, furniture curation, and bespoke fixture design.</p>
                 </div>
                 <div className="border-t border-neutral-700 pt-8">
                    <h4 className="text-xl font-bold uppercase mb-4">Art Direction</h4>
                    <p className="text-neutral-400 text-sm">Exhibition design, visual identity within space, and atmosphere crafting.</p>
                 </div>
              </div>
           </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-black text-white pt-24 pb-12 border-t border-neutral-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            <div className="col-span-1 lg:col-span-2">
              <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-none mb-8">
                Let's Build <br/> The Future.
              </h2>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-500">Address</h4>
              <p className="text-lg flex items-start gap-2">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                123 Hannam-dong, <br />
                Yongsan-gu, Seoul, <br />
                South Korea
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-500">Connect</h4>
              <div className="flex flex-col space-y-4">
                <a href="#" className="flex items-center gap-2 hover:text-neutral-400 transition-colors">
                  <Mail size={18} /> hello@shiningi.com
                </a>
                <a href="#" className="flex items-center gap-2 hover:text-neutral-400 transition-colors">
                  <Instagram size={18} /> @shiningi_studio
                </a>
                <a href="#" className="flex items-center gap-2 hover:text-neutral-400 transition-colors">
                  <Linkedin size={18} /> Shiningi Studio
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end border-t border-neutral-800 pt-8 text-xs text-neutral-600 uppercase tracking-widest">
            <div>
              &copy; 2024 Shiningi Studio. All rights reserved.
            </div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Gemini Integration */}
      <GeminiConsultant />
    </div>
  );
};

export default App;