import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Mail, Briefcase, GitFork, FileText, Send, Loader2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      // Pointing to local FastAPI backend for development
      const response = await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
    
    // Reset status after 3s
    setTimeout(() => {
      if (status !== 'submitting') setStatus('idle');
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-center text-text-secondary max-w-2xl mx-auto mb-16">
            Interested in collaborating on AI systems, scalable architectures, or discussing new opportunities? Feel free to reach out.
          </p>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="flex flex-col justify-center space-y-8">
              <div className="text-2xl font-bold text-white mb-2">Let's build something incredible.</div>
              
              <div className="space-y-6">
                <a href="mailto:haaroon@example.com" className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center group-hover:bg-accent/10 border border-white/5 group-hover:border-accent/30 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-white">Email</div>
                    <div className="font-mono text-sm">haaroon@example.com</div>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center group-hover:bg-accent/10 border border-white/5 group-hover:border-accent/30 transition-all">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-white">LinkedIn</div>
                    <div className="font-mono text-sm">/in/haaroon</div>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center group-hover:bg-accent/10 border border-white/5 group-hover:border-accent/30 transition-all">
                    <GitFork className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-white">GitHub</div>
                    <div className="font-mono text-sm">github.com/haaroon</div>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center group-hover:bg-accent/10 border border-white/5 group-hover:border-accent/30 transition-all">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-white">Resume</div>
                    <div className="font-mono text-sm">Download PDF</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-card/80 p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                    placeholder="How can I help you?"
                  />
                </div>
                <Button 
                  type="submit" 
                  variant="primary" 
                  disabled={status === 'submitting'}
                  className="w-full flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : status === 'success' ? (
                    'Message Sent!'
                  ) : status === 'error' ? (
                    'Error Sending'
                  ) : (
                    <>Send Message <Send className="w-4 h-4" /></>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
