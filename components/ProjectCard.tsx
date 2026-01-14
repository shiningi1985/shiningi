import React from 'react';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  fullWidth?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, fullWidth = false }) => {
  return (
    <div className={`relative group overflow-hidden ${fullWidth ? 'col-span-1 md:col-span-2 aspect-[21/9]' : 'aspect-[3/4] md:aspect-[4/5]'}`}>
      <img 
        src={project.imageUrl} 
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0"
      />
      
      {/* Overlay Text */}
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
      
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-2 opacity-80">{project.category} — {project.year}</p>
            <h3 className={`font-bold uppercase leading-none text-white ${fullWidth ? 'text-4xl md:text-7xl' : 'text-3xl md:text-5xl'}`}>
              {project.title}
            </h3>
          </div>
          
          <button className="bg-white text-black rounded-full p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-4 group-hover:translate-x-0">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};