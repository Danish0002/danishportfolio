import React from "react";
import { ExternalLink, Github, Layers } from "lucide-react";

const ProjectCard = ({ title, description, techStack, projectLink, githubLink, image, categoryLabel }) => {
  const techList = Array.isArray(techStack)
    ? techStack
    : typeof techStack === "string"
    ? techStack.split(",").map((s) => s.trim())
    : [];

  return (
    <div className="group bg-white/95 border border-slate-200/90 rounded-2xl shadow-md p-5 h-full flex flex-col justify-between hover:border-sky-300 hover:shadow-2xl transition-all duration-300 backdrop-blur-xl">
      <div>
        {/* Project Thumbnail Image */}
        <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 border border-slate-200 bg-slate-100 select-none">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          {categoryLabel && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-slate-200/80 px-2.5 py-1 rounded-full text-[11px] font-semibold text-sky-700 shadow-xs flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-sky-500" />
              <span>{categoryLabel}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-600 mb-4 leading-relaxed font-light line-clamp-3">
          {description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {techList.map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-md font-mono font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between mt-2">
        {projectLink && (
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sky-600 font-semibold text-sm hover:text-blue-700 transition-colors"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {githubLink && (
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-500 font-medium text-xs hover:text-slate-900 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
