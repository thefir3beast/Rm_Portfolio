'use client';

import { motion } from 'framer-motion';
import { Brain, Eye, Book, Cloud } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  const skills = [
    {
      icon: Brain,
      title: 'LLM Systems',
      tech: ['GPT-4', 'Claude', 'LangChain', 'ChromaDB'],
      description: 'Building production LLM applications',
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      tech: ['PyTorch', 'YOLOv5', 'Detectron2', 'TensorRT'],
      description: 'Edge-deployed real-time detection',
    },
    {
      icon: Book,
      title: 'Research',
      tech: ['Attention Mechanisms', 'GANs', 'Deep Learning'],
      description: '2 first-author publications',
    },
    {
      icon: Cloud,
      title: 'Production ML',
      tech: ['Docker', 'Kubernetes', 'Azure', 'AWS'],
      description: 'Scalable ML infrastructure',
    },
  ];

  const techStack = {
    languages: ['Python', 'PyTorch', 'TensorFlow', 'JAX', 'SQL', 'JavaScript', 'Bash'],
    llm: ['OpenAI GPT-4', 'Anthropic Claude', 'Llama 3', 'LangChain', 'LlamaIndex', 'ChromaDB', 'Hugging Face'],
    infrastructure: ['Docker', 'Kubernetes', 'Azure AI', 'AWS', 'FastAPI', 'Flask', 'GitHub Actions'],
    vision: ['YOLO', 'Detectron2', 'OpenCV', 'ONNX', 'TensorRT', 'NVIDIA Jetson'],
    specializations: ['LLMs', 'RAG Systems', 'Agentic AI', 'Computer Vision', 'Production ML', 'Edge Deployment'],
  };

  return (
    <section id="about" className="py-20 bg-gray-900">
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
            About Me
          </h2>
          <p className="text-xl text-gray-400">
            ML Engineer | Tech Lead | Researcher
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="w-full max-w-md aspect-square bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-1">
              <div className="w-full h-full bg-gray-800 rounded-2xl overflow-hidden relative">
                <Image 
                  src="/image.png"
                  alt="Rohit Menon"
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-300"
          >
            <p className="text-xl font-semibold text-white mb-4">
              I build AI systems that ship.
            </p>
            <p>
              Currently tech lead at RecVue, where I architected and launched an enterprise LLM platform in 90 days—processing 20,000+ financial documents daily for contract analysis and revenue forecasting.
            </p>
            <p>
              Before that, I spent 2 years at Eagle Eye Networks pushing computer vision models from 87% to 96% accuracy on 11M+ training images, deployed to edge devices across smart city infrastructure.
            </p>
            <p>
              I also research deep learning for genomics at UCCS, where I&apos;ve published 2 first-author papers on attention-based architectures that improve data reconstruction by 30%.
            </p>
            <p>
              I care about systems that work in production, not just in notebooks. I love the challenge of taking cutting-edge ML from paper to product—making it fast, reliable, and useful for real users.
            </p>
          </motion.div>
        </div>

        {/* Skills Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 cursor-pointer"
            >
              <skill.icon className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {skill.title}
              </h3>
              <p className="text-sm text-gray-400 mb-4">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 bg-blue-900/30 text-blue-300 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Technical Skills
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(techStack).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-lg font-semibold text-blue-400 mb-3 capitalize">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

