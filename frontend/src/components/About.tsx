import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { Brain, Code2, Database, Terminal } from 'lucide-react';

export const About: React.FC = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8 text-accent" />,
      title: "AI Engineering",
      description: "Building production-ready AI systems, agentic workflows, and deploying LLM applications."
    },
    {
      icon: <Database className="w-8 h-8 text-accent" />,
      title: "Retrieval Systems",
      description: "Architecting advanced RAG pipelines, vector databases, and semantic search engines."
    },
    {
      icon: <Terminal className="w-8 h-8 text-accent" />,
      title: "Backend Systems",
      description: "Developing scalable REST APIs, microservices, and robust database architectures."
    },
    {
      icon: <Code2 className="w-8 h-8 text-accent" />,
      title: "Full Stack Development",
      description: "Creating responsive, modern web applications from database to user interface."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full mb-8"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-lg text-text-secondary leading-relaxed space-y-6">
              <p>
                I am an engineer deeply passionate about building intelligent systems. My focus is at the intersection of Artificial Intelligence, Machine Learning, and modern Full-Stack development.
              </p>
              <p>
                With a strong problem-solving mindset, I design and implement scalable architectures that bridge the gap between complex AI models and user-friendly applications. I thrive in environments that require continuous learning and tackling cutting-edge technical challenges.
              </p>
              <p>
                Whether it's orchestrating multi-agent LLM workflows, optimizing vector retrieval pipelines, or architecting robust backend services, my goal is always to deliver production-grade software solutions.
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-purple-500/20 blur-3xl -z-10 rounded-full" />
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, idx) => (
                  <Card key={idx} className="p-6 bg-card/60 border-white/5 backdrop-blur-sm">
                    <div className="mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-text-secondary">{feature.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
