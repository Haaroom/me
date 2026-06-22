import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const JOURNEY_STEPS = [
  "Python & Fundamentals",
  "Data Science Ecosystem",
  "Machine Learning Algorithms",
  "Deep Learning & Neural Nets",
  "Natural Language Processing",
  "RAG Architecture",
  "Agentic AI Workflows",
  "Production AI Systems",
];

export const LearningJourney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="py-24 relative" ref={containerRef}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Learning <span className="text-gradient">Journey</span>
        </h2>

        <div className="max-w-2xl mx-auto relative flex flex-col items-center">
          {/* Animated SVG Path */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[4px]">
            <svg width="4" height="100%" className="absolute inset-0">
              <line x1="2" y1="0" x2="2" y2="100%" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
              <motion.line 
                x1="2" y1="0" x2="2" y2="100%" 
                stroke="#00E5FF" 
                strokeWidth="4"
                style={{ pathLength, transformOrigin: "top" }}
              />
            </svg>
          </div>

          {JOURNEY_STEPS.map((step, idx) => (
            <motion.div
              key={idx}
              className="relative w-full flex justify-center py-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-card border border-accent/30 px-6 py-3 rounded-full z-10 shadow-[0_0_15px_rgba(0,229,255,0.15)] backdrop-blur-sm whitespace-nowrap">
                <span className="font-semibold text-white">{step}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
