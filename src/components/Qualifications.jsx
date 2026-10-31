import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Stethoscope, 
  Award, 
  Cpu, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Building2, 
  ExternalLink,
  ChevronRight,
  BookOpen,
  Microscope
} from 'lucide-react';

const QUALIFICATIONS_DATA = [
  {
    id: 'degree',
    type: 'academic',
    title: 'Biological Science (BS)',
    institution: 'University of Veterinary and Animal Sciences (UVAS)',
    location: 'Lahore, Pakistan',
    period: '2023 – Present',
    badge: 'Undergraduate Degree',
    highlight: 'Core Focus: Molecular & Cell Biology, Laboratory Instrumentation, Bio-computation',
    description: 'Enrolled in an intensive biological science program combining theoretical life sciences with extensive practical bench work. Curriculum emphasizes cellular biology, microbiology, analytical laboratory assays, and biostatistical computation.',
    skillsGained: [
      'Microbiological Assays & Culturing',
      'Molecular Genetics & DNA Isolation',
      'Laboratory Safety & SOP Compliance',
      'Bio-statistical Data Modeling',
      'Spectrophotometry & Centrifugation'
    ],
    icon: GraduationCap,
    accentColor: 'emerald'
  },
  {
    id: 'mayo-internship',
    type: 'clinical',
    title: 'Medical Lab Intern',
    institution: 'Mayo Hospital Lahore (King Edward Medical University affiliate)',
    location: 'Lahore, Pakistan',
    period: 'Diagnostic Rotations',
    badge: 'Clinical Healthcare Internship',
    highlight: 'Clinical Hematology, Pathological Chemistry, Blood Banking & Sample Logistics',
    description: 'Active clinical laboratory internship at one of the largest and oldest tertiary care teaching hospitals in South Asia. Operated in high-throughput diagnostic wings under senior pathologist supervision, executing specimen handling and analyzer calibration.',
    skillsGained: [
      'Automated Hematology Counters',
      'Clinical Biochemistry Screening',
      'Blood Banking & Cross-matching',
      'Chain-of-Custody Specimen Processing',
      'Sterile Technique & Bio-Hazard Protocol'
    ],
    icon: Stethoscope,
    accentColor: 'blue'
  },
  {
    id: 'ai-python',
    type: 'cert',
    title: 'Python Execution Environments with LLMs',
    institution: 'Coursera & Microsoft Certified',
    location: 'Online Credential',
    period: 'Completed with Distinction',
    badge: 'AI & Engineering Certification',
    highlight: 'Sandboxed Python Runtimes, Local & Cloud LLM Pipelines, Structured Outputs',
    description: 'Specialized credential focusing on the architecture and secure orchestration of code execution environments for Large Language Models. Built practical pipelines connecting Python scripts with LLM agents for code synthesis, debugging, and data extraction.',
    skillsGained: [
      'LLM Function Calling & Tool Use',
      'Python Sandbox Runtimes',
      'Automated Prompt Engineering',
      'Vector & Structured JSON Parsing',
      'API Integration (OpenAI & Gemini APIs)'
    ],
    icon: Cpu,
    accentColor: 'purple'
  },
  {
    id: 'sukkur-iba',
    type: 'cert',
    title: 'E-Commerce Certification',
    institution: 'Sukkur IBA University',
    location: 'Sukkur / Distance Learning',
    period: 'Professional Credential',
    badge: 'Business & Digital Operations',
    highlight: 'Digital Commerce, Store Management, Supply Logistics & Client Growth',
    description: 'Accredited program administered by Sukkur IBA University, focusing on digital storefront mechanics, omnichannel commerce workflows, consumer economics, payment gateways, and data-driven marketing funnels.',
    skillsGained: [
      'Digital Storefront Infrastructure',
      'Inventory & Catalog Systems',
      'Customer Acquisition Economics',
      'Payment Gateway Integrations',
      'E-Commerce Data Analytics'
    ],
    icon: Award,
    accentColor: 'amber'
  }
];

export default function Qualifications() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(QUALIFICATIONS_DATA[0]);

  const filteredItems = QUALIFICATIONS_DATA.filter((item) => {
    if (activeFilter === 'academic') return item.type === 'academic' || item.type === 'clinical';
    if (activeFilter === 'cert') return item.type === 'cert';
    return true;
  });

  return (
    <section id="qualifications" className="py-16 sm:py-24 bg-[#121212] relative border-t border-neutral-900">
      {/* Background subtleties */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-7xl mx-auto h-full flex justify-between opacity-5">
          <div className="w-px h-full bg-white" />
          <div className="w-px h-full bg-white" />
          <div className="w-px h-full bg-white" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
              <span className="text-white">//</span> 01. Academic & Professional Timeline
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Qualifications & Experience
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400 max-w-xl">
              An interdisciplinary foundation spanning biological laboratory sciences, clinical hospital rotations, and certified computational AI workflows.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-neutral-900/90 border border-neutral-800 rounded-xl self-start md:self-auto overflow-x-auto no-scrollbar max-w-full">
            {[
              { id: 'all', label: 'All Credentials' },
              { id: 'academic', label: 'Academic & Medical' },
              { id: 'cert', label: 'Certifications & AI' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${
                  activeFilter === tab.id
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Qualifications Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {filteredItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-[#171717] hover:bg-[#1a1a1a] border border-neutral-800 hover:border-neutral-700 rounded-2xl p-5 sm:p-7 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                {/* Top Card Meta */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-neutral-400 block">
                          {item.badge}
                        </span>
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white group-hover:text-neutral-100 transition">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300 self-start sm:self-auto shrink-0">
                      <Calendar className="w-3 h-3 text-neutral-400" />
                      {item.period}
                    </span>
                  </div>

                  {/* Institution & Location */}
                  <div className="space-y-1 mb-4 pb-4 border-b border-neutral-800/80">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-300">
                      <Building2 className="w-4 h-4 text-neutral-400 shrink-0" />
                      <span>{item.institution}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Highlight pill */}
                  <div className="mb-4 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg inline-block break-words">
                    ⚡ {item.highlight}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Skills tags */}
                <div className="pt-4 border-t border-neutral-800/80">
                  <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2">
                    Key Competencies & Practical Knowledge:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skillsGained.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-900/90 text-neutral-300 border border-neutral-800"
                      >
                        <CheckCircle2 className="w-3 h-3 text-neutral-400 shrink-0" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Institutional Synergy Callout */}
        <div className="mt-8 sm:mt-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-neutral-900 via-[#181818] to-neutral-900 border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
              <Microscope className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">The Bridge: Life Sciences & Computational Systems</h4>
              <p className="text-xs text-neutral-400 mt-0.5">
                Leveraging biological laboratory training with low-level computing and Python LLM execution for scientific inquiry.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <span className="text-xs font-mono text-neutral-400">UVAS & Mayo Hospital Trained</span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
