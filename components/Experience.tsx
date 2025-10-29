'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';

const Experience = () => {
  const experiences = [
    {
      company: 'RecVue Inc.',
      location: 'Palo Alto, CA',
      title: 'AI Data Scientist & Tech Lead',
      duration: 'July 2025 - Present',
      duration2: 'AI Intern | June 2024 - August 2024',
      logo: '/recvue_icon.avif',
      description: 'Tech lead for RecVue AI Assistant, an enterprise LLM platform serving contract analysis, revenue forecasting, and billing intelligence.',
      achievements: [
        'Architected and shipped production LLM platform in 90 days, integrating GPT-4, Claude 3.5 Sonnet, and Llama 3.1 with ChromaDB for RAG',
        'Built multi-agent reasoning system achieving 60% reduction in analyst query resolution time through semantic document search',
        'Engineered microservices architecture processing 20K+ financial documents daily with sub-2-second response latency',
        'Developed NL-to-SQL system enabling non-technical users to query billing databases with 95%+ accuracy',
        'Established MLOps infrastructure including prompt versioning, A/B testing, and continuous deployment pipelines',
      ],
      tech: ['GPT-4', 'Claude', 'Llama', 'LangChain', 'ChromaDB', 'Docker', 'Azure', 'FastAPI', 'Python'],
    },
    {
      company: 'Eagle Eye Networks',
      location: 'Bangalore, India',
      title: 'AI Developer',
      duration: 'June 2021 - May 2023',
      logo: '/eagle_eye_networks_icon.jpg',
      description: 'Developed production computer vision models for traffic and road-object detection deployed to smart city infrastructure.',
      achievements: [
        'Improved YOLOv5 baseline from 87% to 96% mAP training on 11+ datasets totaling 11M+ annotated images',
        'Built edge-optimized inference pipelines for NVIDIA Jetson platforms using TensorRT, reducing model size by 40%',
        'Designed automated training infrastructure processing diverse traffic conditions with continuous evaluation pipelines',
        'Enabled new analytics products through novel object detection capabilities for license plates and vehicle classification',
      ],
      tech: ['PyTorch', 'YOLOv5', 'Detectron2', 'ONNX', 'TensorRT', 'NVIDIA Jetson', 'OpenCV'],
    },
    {
      company: 'Intel India',
      location: 'Bangalore, India',
      title: 'AI Research Intern',
      duration: 'January 2020 - May 2020',
      logo: '/intel_icon.png',
      description: 'Researched few-shot learning for traffic object detection using meta-learning approaches.',
      achievements: [
        'Achieved 78% accuracy with only 50 examples per class using MAML and Prototypical Networks',
        'Implemented transferable visual embeddings reducing data annotation requirements by 60%',
      ],
      tech: ['PyTorch', 'MAML', 'Few-shot Learning'],
    },
  ];

  const metrics = [
    { value: '20K+', label: 'Documents Processed Daily' },
    { value: '96%', label: 'Model Accuracy Achieved' },
    { value: '90 Days', label: '0-to-1 Product Launch' },
    { value: '11M+', label: 'Training Images' },
  ];

  return (
    <section id="experience" className="py-20 bg-dark-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-400">
            Building production AI systems
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-blue-500 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center overflow-hidden border border-gray-700">
                    {exp.logo && exp.logo.includes('.') ? (
                      <Image 
                        src={exp.logo} 
                        alt={`${exp.company} logo`}
                        width={64}
                        height={64}
                        className="object-contain p-2"
                      />
                    ) : (
                      <span className="text-white font-bold text-sm">{exp.logo}</span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 text-blue-400 font-semibold mb-2">
                        <Briefcase className="w-4 h-4" />
                        {exp.company}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                      </div>
                      {exp.duration2 && (
                        <div className="flex items-center gap-1 text-sm text-gray-400 mt-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration2}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4">{exp.description}</p>

                  <div className="space-y-2 mb-6">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-gray-400 text-sm">{achievement}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-6 text-center"
            >
              <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
              <div className="text-sm text-white/80">{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

