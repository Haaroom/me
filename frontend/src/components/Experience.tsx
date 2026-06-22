import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    role: "AI Engineer Intern",
    company: "Tech Solutions Inc.",
    date: "2025 - Present",
    description: "Developing intelligent agent workflows using LangGraph and deploying LLMs for enterprise data processing. Reduced manual data entry by 40% through automated extraction pipelines.",
    tech: ["Python", "LangChain", "OpenAI API", "FastAPI"]
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    date: "2024 - 2025",
    description: "Architected and built full-stack web applications for local businesses. Implemented secure REST APIs, modern React frontends, and managed database deployments.",
    tech: ["React", "TypeScript", "Node.js", "MongoDB"]
  },
  {
    role: "Machine Learning Researcher",
    company: "University AI Lab",
    date: "2023 - 2024",
    description: "Conducted research on optimizing transformer-based models for edge devices. Co-authored a paper on efficient attention mechanisms.",
    tech: ["PyTorch", "Transformers", "CUDA", "Python"]
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-background-secondary relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
            Professional <span className="text-gradient">Experience</span>
          </h2>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline Line */}
            <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent/50 via-purple-500/50 to-transparent md:-translate-x-1/2" />

            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start mb-12 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-8 h-8 rounded-full bg-background border-4 border-accent shadow-[0_0_15px_rgba(0,229,255,0.5)] md:-translate-x-1/2 mt-1 z-10" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                  <div className="glass p-6 rounded-xl hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-shadow border-t-2 border-t-accent/20">
                    <span className="text-accent text-sm font-mono font-bold">{exp.date}</span>
                    <h3 className="text-xl font-bold mt-2 text-white">{exp.role}</h3>
                    <h4 className="text-text-secondary font-medium mb-4">{exp.company}</h4>
                    <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${idx % 2 === 0 ? '' : 'md:justify-end'}`}>
                      {exp.tech.map(t => (
                        <span key={t} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
