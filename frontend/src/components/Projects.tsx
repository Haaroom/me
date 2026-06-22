import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { ExternalLink, GitFork } from 'lucide-react';

const PROJECTS = [
  {
    title: "AI RAG System",
    description: "Enterprise-grade Retrieval-Augmented Generation system capable of semantic search and intelligent Q&A over extensive document bases. Implemented with dynamic chunking and vector storage optimization.",
    tech: ["Python", "LangChain", "LlamaIndex", "Vector DB", "FastAPI"],
    github: "#",
    live: "#"
  },
  {
    title: "AI Agent Workflow",
    description: "Autonomous multi-agent system designed to solve complex multi-step reasoning tasks. Features memory management, tool utilization, and self-reflection loops.",
    tech: ["LangGraph", "LLM", "Tools", "Memory", "Python"],
    github: "#",
    live: "#"
  },
  {
    title: "Machine Learning Project",
    description: "End-to-end predictive modeling pipeline. Includes extensive exploratory data analysis, feature engineering, hyperparameter tuning, and model evaluation metrics.",
    tech: ["Scikit-Learn", "Pandas", "NumPy", "Jupyter"],
    github: "#",
    live: "#"
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time interactive data visualization platform. Ingests streaming data and provides actionable insights through dynamic charts and filterable metrics.",
    tech: ["Dash", "Plotly", "SQLite", "Python"],
    github: "#",
    live: "#"
  },
  {
    title: "Full Stack Application",
    description: "Scalable modern web application featuring secure user authentication, complex state management, and a highly responsive user interface.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "#",
    live: "#"
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-center text-text-secondary max-w-2xl mx-auto mb-16">
            A selection of production-grade systems, AI models, and applications I've engineered.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={idx === 0 ? 'lg:col-span-2' : ''}
              >
                <Card className={`h-full flex flex-col group overflow-hidden ${idx === 0 ? 'lg:flex-row gap-8 items-center p-8' : 'p-6'}`}>
                  {/* Image Placeholder */}
                  <div className={`bg-background-secondary rounded-lg overflow-hidden relative ${idx === 0 ? 'w-full lg:w-1/2 h-64 lg:h-80' : 'w-full h-48 mb-6'}`}>
                    <div className="absolute inset-0 bg-accent/5 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <div className="w-full h-full flex items-center justify-center text-text-secondary border border-white/5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3N2Zz4=')]">
                      <span className="font-mono opacity-50">Project Image Placeholder</span>
                    </div>
                  </div>

                  <div className={`flex flex-col justify-center ${idx === 0 ? 'w-full lg:w-1/2' : 'flex-1'}`}>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                    <p className="text-text-secondary mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(t => (
                        <span key={t} className="text-xs font-mono text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className={`flex gap-4 ${idx !== 0 ? 'mt-auto' : ''}`}>
                      <a href={project.live} className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </a>
                      <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
                        <GitFork className="w-4 h-4" /> Source Code
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
