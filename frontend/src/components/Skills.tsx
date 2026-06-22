import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SkillCategory = {
  id: string;
  name: string;
  skills: string[];
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    name: "Artificial Intelligence",
    skills: ["Generative AI", "LLM Applications", "Prompt Engineering", "AI Agents", "Agent Workflows", "LangChain", "LangGraph", "LlamaIndex", "RAG Systems", "Vector Databases", "Embeddings", "Semantic Search", "AI Application Development"]
  },
  {
    id: "ml",
    name: "Machine Learning",
    skills: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Feature Engineering", "Classification", "Regression", "Clustering", "Scikit-Learn"]
  },
  {
    id: "dl",
    name: "Deep Learning & NLP",
    skills: ["Neural Networks", "ANN", "CNN", "LSTM", "TensorFlow", "Keras", "Text Processing", "Transformers"]
  },
  {
    id: "python",
    name: "Python Ecosystem",
    skills: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "SciPy", "Plotly", "Dash", "Streamlit"]
  },
  {
    id: "fullstack",
    name: "Full Stack & Backend",
    skills: ["FastAPI", "REST APIs", "Authentication", "API Integration", "React", "TypeScript", "Tailwind CSS", "UI Engineering"]
  },
  {
    id: "db_tools",
    name: "Databases & Tools",
    skills: ["SQLite", "MongoDB", "SQL", "Supabase", "Git", "GitHub", "VS Code", "Jupyter Notebook", "Postman"]
  }
];

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].id);

  return (
    <section id="skills" className="py-24 bg-background-secondary relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-background-secondary to-background-secondary pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Technical <span className="text-gradient">Ecosystem</span>
          </h2>
          <p className="text-center text-text-secondary max-w-2xl mx-auto mb-16">
            A comprehensive overview of the technologies, frameworks, and tools I use to build intelligent systems and scalable applications.
          </p>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Category Selector */}
            <div className="w-full md:w-1/3 flex flex-col gap-2">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-left px-6 py-4 rounded-xl transition-all duration-300 ${
                    activeCategory === cat.id 
                      ? 'bg-card border-l-4 border-accent shadow-[0_0_20px_rgba(0,229,255,0.1)] text-white font-medium' 
                      : 'hover:bg-card/50 text-text-secondary hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Skill Cloud Display */}
            <div className="w-full md:w-2/3 min-h-[400px] glass rounded-2xl p-8 relative overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-wrap justify-center gap-4 relative z-10"
                >
                  {SKILL_CATEGORIES.find(c => c.id === activeCategory)?.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="px-6 py-3 rounded-full bg-background border border-white/10 text-sm md:text-base shadow-lg hover:border-accent/50 hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all cursor-default"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
