import React from "react";
import { ExternalLink, Award } from "lucide-react";

const CertificateCard = ({ cert }) => {
  return (
    <div className="group bg-white/95 border border-slate-200/90 rounded-2xl p-6 shadow-md hover:shadow-2xl flex flex-col justify-between h-full transition-all duration-300 hover:border-sky-300 backdrop-blur-xl">
      <div>
        <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 border border-slate-200 bg-slate-100 select-none">
          <img
            src={cert.image}
            alt={cert.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {cert.categoryLabel && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-slate-200/80 px-2.5 py-1 rounded-full text-[11px] font-semibold text-sky-700 shadow-xs flex items-center gap-1.5">
              <Award className="w-3 h-3 text-sky-500" />
              <span>{cert.categoryLabel}</span>
            </div>
          )}
        </div>

        <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
          {cert.title}
        </h3>

        <div className="text-xs text-slate-600 mb-1">
          <span className="font-semibold text-slate-700">Issuer:</span> {cert.issuer}
        </div>
        <div className="text-xs text-slate-500 mb-4">
          <span className="font-semibold text-slate-700">Date:</span> {cert.date}
        </div>
      </div>

      <a
        href={cert.certificateLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-blue-700 transition-colors pt-3 border-t border-slate-100"
      >
        <span>View Certificate</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};

export default CertificateCard;
