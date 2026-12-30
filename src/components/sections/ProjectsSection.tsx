import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../projects/ProjectCard';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../../data/projects';

const ProjectsSection: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="projects" className="py-20 portfolio-surface">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="container mx-auto"
            >
                {/* Title */}
                <motion.div
                    variants={itemVariants}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Mis <span className="gradient-text">Proyectos</span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-4">
                        Microservicios, integración continua y despliegue en la nube.
                    </p>
                    <div className="w-20 h-1 portfolio-surface mx-auto rounded-full" />
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    className="project-list mb-16"
                >
                    {featuredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    variants={itemVariants}
                    className="text-center"
                >
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Consulta el catálogo de proyectos o explora mis repositorios en GitHub.
                    </p>
                    <Link className="btn-outline inline-flex mb-3 mr-3" to="/projects">Todos los proyectos</Link>
                    <motion.a
                        href="https://github.com/juandax777"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-outline px-8 py-3 inline-block"
                    >
                        Ver en GitHub
                    </motion.a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default ProjectsSection;