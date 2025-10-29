'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Book, GraduationCap } from 'lucide-react';
import Image from 'next/image';

const Research = () => {
  const publications = [
    {
      title: 'Unicorn: Enhancing Single-Cell Hi-C Data with Blind Super-Resolution for 3D Genome Structure Reconstruction',
      authors: 'Mohan Kumar B. Chandrashekar*, Rohit Menon*, Samuel Olowofila, Oluwatosin Oluwadare',
      authorsNote: '*Equal first-author',
      journal: 'Bioinformatics, Volume 41, Supplement 1, July 2025',
      image: '/unicorn_arch_image.jpeg',
      summary:
        'Built a novel blind super-resolution framework that dynamically learns degradation kernels for single-cell chromosomal data. Instead of using predefined degradation ratios (1/16, 1/32), our model learns optimal degradation directly from data, achieving 30% better reconstruction.',
      keyResults: [
        '30% improvement in PSNR/SSIM over state-of-the-art',
        'PSNR: 30.12 vs 27.94 (best baseline)',
        'SSIM: 0.882 vs 0.855',
        'Validated with experimental FISH data (0.987 Pearson correlation)',
      ],
      innovation:
        'Dynamic degradation kernel learning that adapts to dataset characteristics without predefined downsampling, enabling more accurate 3D genome structure reconstruction.',
      impact:
        'Better resolution enables more accurate understanding of how genes are regulated, with potential implications for disease treatment.',
      links: {
        paper: 'https://academic.oup.com/bioinformatics/article/41/Supplement_1/i475/8199354',
        github: 'https://github.com/OluwadareLab/Unicorn',
      },
    },
    {
      title: 'ScHiCAtt: Enhancing Single-Cell Hi-C Data Resolution Using Attention-Based Models',
      authors: 'H.M. Chowdhury*, Rohit Menon*, et al.',
      authorsNote: '*Equal first-author',
      journal: 'Computational and Structural Biotechnology Journal, 2025',
      image: '/schicatt_arch_image.jpg',
      summary:
        'Designed hybrid attention architecture combining self, local, and dynamic attention mechanisms with GAN-based training for genomic data super-resolution.',
      keyResults: [
        '29% improvement in promoter-enhancer interaction detection',
        'Superior cross-cell-type generalization',
        'Novel GAN-based training approach',
        'Outperformed existing methods across multiple metrics',
      ],
      innovation:
        'Hybrid attention mechanism that respects unique properties of chromosomal interaction matrices, combined with adversarial training for biological fidelity.',
      impact:
        'Improved ability to detect regulatory interactions critical for understanding gene expression.',
      links: {
        paper: 'https://www.sciencedirect.com/science/article/pii/S2001037025000625',
        github: 'https://github.com/OluwadareLab/ScHiCAtt',
      },
    },
  ];

  const education = [
    {
      degree: 'M.S. Computer Science',
      institution: 'University of Colorado Colorado Springs',
      duration: '2023 - 2025',
      logo: '/uccs_icon.png',
      details: [
        'Specialized in machine learning and computational biology',
        'Research advisor: Dr. Oluwatosin Oluwadare',
        'Focus: Attention-based architectures for genomic data',
      ],
    },
    {
      degree: 'B.Tech Computer Science',
      institution: 'PES University, Bangalore, India',
      duration: '2017 - 2021',
      logo: '/pes_univ_logo.jpg',
      details: ['Foundation in algorithms, systems, and machine learning', 'Started journey in computer vision and deep learning'],
    },
  ];

  return (
    <section id="research" className="py-20 bg-dark-background">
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
            Research & Publications
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-6">
            Deep learning architectures for computational biology
          </p>
          <p className="text-gray-400 max-w-3xl mx-auto">
            I develop deep learning architectures for computational biology, focusing on attention mechanisms for genomic data analysis. My research addresses how modern transformer-style attention can enhance sparse, noisy single-cell genomic data.
          </p>
        </motion.div>

        {/* Publications */}
        <div className="space-y-16 mb-20">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-800 rounded-2xl p-8 border border-gray-700"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left: Image/Visual */}
                <div className="relative bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl h-64 overflow-hidden">
                  {pub.image ? (
                    <Image 
                      src={pub.image}
                      alt={pub.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl font-bold text-white/30">🚬</div>
                    </div>
                  )}
                </div>

                {/* Right: Content */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">{pub.title}</h3>

                  <div className="mb-4">
                    <p className="text-gray-300 mb-1">{pub.authors}</p>
                    {pub.authorsNote && (
                      <p className="text-sm text-gray-400 italic">{pub.authorsNote}</p>
                    )}
                    <p className="text-sm text-blue-400 font-semibold mt-2">{pub.journal}</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Summary</h4>
                      <p className="text-gray-400 text-sm">{pub.summary}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Key Results</h4>
                      <ul className="space-y-1">
                        {pub.keyResults.map((result, i) => (
                          <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                            <span className="text-blue-400 mt-1">•</span>
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Innovation</h4>
                      <p className="text-gray-400 text-sm">{pub.innovation}</p>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-4">
                    {pub.links.paper && (
                      <a
                        href={pub.links.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Book className="w-4 h-4" />
                        Read Paper
                      </a>
                    )}
                    {pub.links.github && (
                      <a
                        href={pub.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 border-2 border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">Education</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden border border-gray-700">
                    {edu.logo ? (
                      <Image 
                        src={edu.logo} 
                        alt={`${edu.institution} logo`}
                        width={64}
                        height={64}
                        className="object-contain p-2"
                      />
                    ) : (
                      <GraduationCap className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                    <p className="text-blue-400 font-semibold mb-2">{edu.institution}</p>
                    <p className="text-sm text-gray-400 mb-3">{edu.duration}</p>
                    <ul className="space-y-1">
                      {edu.details.map((detail, i) => (
                        <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                          <span className="text-blue-400 mt-1">•</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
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

export default Research;

