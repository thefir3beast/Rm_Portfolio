'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const Projects = () => {
  const projects = [
    {
      title: 'RecVue AI Assistant',
      category: 'Industry',
      image: '/recvue_project_screenshot.svg',
      description:
        'Production LLM platform processing 20K+ financial documents daily. Built multi-agent system with GPT-4, Claude 3.5, and Llama 3.1 integrated with ChromaDB for RAG. Achieved 60% reduction in query resolution time. Delivered 0-to-1 product launch in 90 days.',
      metrics: ['20K+ documents/day', '60% faster resolution', '90-day launch', 'Sub-2s latency'],
      tech: ['GPT-4', 'Claude', 'Llama', 'LangChain', 'ChromaDB', 'Docker', 'Azure', 'FastAPI', 'Python'],
      links: { github: '', demo: '', caseStudy: '' },
      featured: true,
    },
    {
      title: 'Unicorn - Genomic Data Super-Resolution',
      category: 'Research',
      image: '/unicorn_arch_image.jpeg',
      description:
        'Novel blind super-resolution framework for single-cell Hi-C data achieving 30% improvement over state-of-the-art (PSNR: 30.12 vs 27.94 baseline). Published in Bioinformatics (2025). Validated against experimental FISH data with 0.987 Pearson correlation.',
      metrics: ['30% improvement over SOTA', 'PSNR: 30.12', '0.987 correlation', 'Published in Bioinformatics'],
      tech: ['PyTorch', 'Attention Mechanisms', 'Deep Learning'],
      links: {
        github: 'https://github.com/OluwadareLab/Unicorn',
        paper: 'https://academic.oup.com/bioinformatics/article/41/Supplement_1/i475/8199354',
        demo: '',
      },
      featured: true,
    },
    {
      title: 'Traffic Analytics CV Pipeline',
      category: 'Industry',
      image: '/eagle_eye_networks_icon.jpg',
      description:
        'Production computer vision system trained on 11M+ images across diverse traffic conditions. Improved YOLOv5 baseline from 87% to 96% mAP through transfer learning and architecture optimization. Deployed to NVIDIA Jetson edge devices with TensorRT optimization.',
      metrics: ['11M+ training images', '87% → 96% mAP', '40% model size reduction', 'Real-time inference'],
      tech: ['PyTorch', 'YOLOv5', 'Detectron2', 'ONNX', 'TensorRT', 'NVIDIA Jetson', 'OpenCV'],
      links: { github: '', report: '' },
    },
    {
      title: 'ScHiCAtt - Attention-Based Hi-C Enhancement',
      category: 'Research',
      image: '/schicatt_arch_image.jpg',
      description:
        'Hybrid attention architecture (self, local, dynamic) with GAN-based training for genomic data super-resolution. Achieved 29% improvement in promoter-enhancer interaction detection with superior cross-cell-type generalization. Published in CSBJ (2025).',
      metrics: ['29% improvement', 'Cross-cell type generalization', 'GAN-based training', 'Published in CSBJ'],
      tech: ['PyTorch', 'Attention Mechanisms', 'GANs', 'Deep Learning'],
      links: {
        paper: 'https://www.sciencedirect.com/science/article/pii/S2001037025000625',
        github: 'https://github.com/OluwadareLab/ScHiCAtt',
      },
    },
    {
      title: 'Saga - Travel Planner',
      category: 'Personal Project',
      image: '/saga_screenshot.jpg',
      description:
        'A comprehensive travel planning application with multi-step workflow for creating detailed itineraries. Features city selection, day-wise planning, travel routes, flight & hotel booking, visa information, and PDF export. Built with a modern React architecture and intuitive UI for seamless trip planning.',
      metrics: ['Multi-step Planning', 'PDF Export', 'Route Optimization', 'Responsive Design'],
      tech: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'JavaScript'],
      links: { 
        github: 'https://github.com/SagaDeveloper/saga',
        demo: '' 
      },
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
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
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A collection of my work spanning production ML systems and research
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all duration-300 cursor-pointer group flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 bg-gradient-to-br from-blue-600 to-cyan-500 overflow-hidden">
                {project.image ? (
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl font-bold text-white/20">{project.title.substring(0, 2)}</div>
                  </div>
                )}
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Featured
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs px-2 py-1 bg-blue-900/30 text-blue-300 rounded-full">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>

                <p className="text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="text-xs text-gray-500">
                      • {metric}
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 mt-auto pt-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {project.links.paper && (
                    <a
                      href={project.links.paper}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Paper
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

