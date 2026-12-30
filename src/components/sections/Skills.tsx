import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiServer, FiDatabase, FiCloud, FiGitBranch } from 'react-icons/fi';

const Skills: React.FC = () => {
  const skillsData = [
    {
      category: 'Lenguajes',
      icon: FiCode,
      skills: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'Software Engineering',
      icon: FiServer,
      skills: ['FastAPI', 'Django', 'Spring Boot', 'Java 17', 'Maven', 'Microservicios', 'APIs REST'],
    },
    {
      category: 'Automatización e integración',
      icon: FiCode,
      skills: ['Python', 'GraphQL', 'RabbitMQ', 'Power Apps', 'Copilot Studio', 'Power BI'],
    },
    {
      category: 'Bases de Datos',
      icon: FiDatabase,
      skills: ['PostgreSQL', 'MySQL', 'SQL', 'Planes de ejecución', 'Índices'],
    },
    {
      category: 'Cloud Computing',
      icon: FiCloud,
      skills: ['AWS', 'Google Cloud', 'Docker', 'Docker Compose', 'Supabase Storage', 'Terraform básico'],
    },
    {
      category: 'Sistemas y operación',
      icon: FiCode,
      skills: ['Linux básico', 'Windows básico', 'Fundamentos de Kubernetes'],
    },
    {
      category: 'DevOps',
      icon: FiGitBranch,
      skills: ['Git', 'GitHub Actions', 'pytest', 'Ruff', 'Trivy', 'Integración continua'],
    },
    {
      category: 'Idiomas',
      icon: FiCode,
      skills: ['Español nativo', 'Inglés B1 (en formación)'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    hover: { scale: 1.1, rotate: 2 },
  };

  return (
    <section id="skills" className="py-20 portfolio-surface">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="container mx-auto"
      >
        {/* Title */}
        <motion.div
          variants={categoryVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Mis <span className="gradient-text">Habilidades</span>
          </h2>
          <div className="w-20 h-1 portfolio-surface mx-auto rounded-full" />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillsData.map((category, catIdx) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={catIdx}
                variants={categoryVariants}
                whileHover={{ y: -10 }}
                className={`bg-white dark:bg-slate-800 rounded-xl p-8 flex flex-col shadow-md hover:shadow-2xl transition-colors border border-gray-100 dark:border-slate-700`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>

                {/* Skills Badges */}
                <motion.div
                  className="flex flex-wrap gap-3"
                  variants={containerVariants}
                >
                  {category.skills.map((skill, idx) => (
                    <motion.button
                      key={idx}
                      variants={skillVariants}
                      whileHover="hover"
                      className="px-4 py-2 rounded-lg portfolio-surface text-gray-900 dark:text-white font-semibold text-sm hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.button>
                  ))}
                </motion.div>
                <div className="mt-auto pt-6 flex justify-end" aria-hidden="true">
                  <span className="inline-flex p-3 rounded-lg technical-icon">
                    <IconComponent className="w-6 h-6" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Progress Section */}
        <motion.div
          variants={categoryVariants}
          className="mt-16 max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Nivel de Proficiencia
          </h3>
          <div className="space-y-6">
            {[
              { name: 'Python', level: 95 },
              { name: 'SQL', level: 90 },
              { name: 'AWS/GCP', level: 85 },
              { name: 'Java', level: 80 },
              { name: 'React/TypeScript', level: 85 },
            ].map((skill, idx) => (
              <motion.div
                key={idx}
                variants={categoryVariants}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                  <span className="text-blue-600 dark:text-blue-400">{skill.level}%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className="h-full portfolio-surface rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;