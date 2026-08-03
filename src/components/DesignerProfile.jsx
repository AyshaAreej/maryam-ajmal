import React from 'react';
import { User, GraduationCap, Briefcase, Wrench, Phone, Mail, Instagram, MapPin, Award, CheckCircle, ExternalLink } from 'lucide-react';
import { designerInfo } from '../data/portfolioData';

export default function DesignerProfile() {
  return (
    <section id="profile" className="py-20 bg-[#07120c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-3">
            <User className="w-4 h-4" />
            <span>Designer Profile & Background</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-white tracking-tight">
            MEET THE DESIGNER
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border border-[#d4af37]/20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-bl-full pointer-events-none" />
            
            {/* Image Frame */}
            <div className="relative mb-6 text-center">
              <div className="w-44 h-56 mx-auto rounded-xl p-1.5 bg-gradient-to-b from-[#d4af37] via-[#1b3b2b] to-[#0e2619] shadow-xl overflow-hidden group">
                <img
                  src={designerInfo.profileImage}
                  alt={designerInfo.name}
                  className="w-full h-full object-cover rounded-lg filter group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to placeholder if image load issue occurs
                    e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
                  }}
                />
              </div>
              <div className="mt-4">
                <h3 className="font-serif-editorial text-3xl font-bold text-white tracking-wide">
                  {designerInfo.name}
                </h3>
                <p className="text-sm font-sans-modern text-[#d4af37] uppercase tracking-widest font-semibold mt-1">
                  {designerInfo.title}
                </p>
                <div className="inline-block mt-2 px-3 py-1 bg-[#1b3b2b]/60 border border-[#d4af37]/30 rounded-full text-xs text-[#8ba892]">
                  {designerInfo.degree} ({designerInfo.batch})
                </div>
              </div>
            </div>

            {/* Profile Bio */}
            <div className="border-t border-[#d4af37]/20 pt-6 mb-6">
              <h4 className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">About Me</h4>
              <p className="text-sm text-gray-300 leading-relaxed font-sans-modern">
                {designerInfo.bio}
              </p>
            </div>

            {/* Contact Details */}
            <div className="border-t border-[#d4af37]/20 pt-6 space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">Contact Information</h4>
              
              <a
                href={`tel:${designerInfo.phoneRaw}`}
                className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0e2619]/60 border border-[#d4af37]/10 hover:border-[#d4af37]/40 text-gray-200 hover:text-[#d4af37] transition-all text-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#1b3b2b] flex items-center justify-center text-[#d4af37]">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{designerInfo.phone}</span>
              </a>

              <a
                href={`mailto:${designerInfo.email}`}
                className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0e2619]/60 border border-[#d4af37]/10 hover:border-[#d4af37]/40 text-gray-200 hover:text-[#d4af37] transition-all text-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#1b3b2b] flex items-center justify-center text-[#d4af37]">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="truncate">{designerInfo.email}</span>
              </a>

              <a
                href="https://instagram.com/maryy_a_artist"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0e2619]/60 border border-[#d4af37]/10 hover:border-[#d4af37]/40 text-gray-200 hover:text-[#d4af37] transition-all text-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#1b3b2b] flex items-center justify-center text-[#d4af37]">
                  <Instagram className="w-4 h-4" />
                </div>
                <span>Instagram: {designerInfo.instagram}</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto text-gray-400" />
              </a>
            </div>
          </div>

          {/* Right Column: Experience, Education, Skills */}
          <div className="lg:col-span-7 space-y-8">
            {/* Education Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[#d4af37]/20 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1b3b2b] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-white">Education & Credentials</h3>
                  <p className="text-xs text-[#8ba892]">Academic performance & qualifications</p>
                </div>
              </div>

              <div className="space-y-6">
                {designerInfo.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-[#d4af37]/30 space-y-1">
                    <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#d4af37]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-semibold text-white">{edu.degree}</h4>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-[#1b3b2b] text-[#d4af37] border border-[#d4af37]/20">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-sm text-[#8ba892] font-medium">{edu.institution}</p>
                    <p className="text-xs text-gray-400">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[#d4af37]/20 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1b3b2b] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-white">Professional Experience</h3>
                  <p className="text-xs text-[#8ba892]">Internships & industry practice</p>
                </div>
              </div>

              <div className="space-y-6">
                {designerInfo.experience.map((exp, idx) => (
                  <div key={idx} className="bg-[#0e2619]/40 p-4 rounded-xl border border-[#d4af37]/10 hover:border-[#d4af37]/30 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-base font-semibold text-white">{exp.role}</h4>
                      <span className="text-xs text-[#d4af37] font-semibold bg-[#1b3b2b]/80 px-2.5 py-0.5 rounded-full">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#8ba892] font-medium mb-2">{exp.company}</p>
                    <p className="text-xs text-gray-300 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Software Grid */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[#d4af37]/20 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1b3b2b] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-white">Technical & Creative Skills</h3>
                  <p className="text-xs text-[#8ba892]">Garment construction, digital tools & artistry</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {designerInfo.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-lg bg-[#0e2619]/60 border border-[#d4af37]/15">
                    <CheckCircle className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                    <span className="text-xs font-medium text-gray-200">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
