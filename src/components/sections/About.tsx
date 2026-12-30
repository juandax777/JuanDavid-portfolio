import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';

const About: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
    };

    const educationList = [
        {
            school: 'Universidad Central',
            program: 'Ingeniería de Sistemas',
            year: 'Feb 2021 – Dic 2026',
            status: 'Materias finalizadas · En proceso de grado',
            focus: 'Software, Datos y Cloud',
        },
        {
            school: 'Universidad Pedagógica Nacional · Centro de Lenguas',
            program: 'Inglés Intensivo',
            year: 'Jul 2025 – Jun 2026',
            focus: 'Lectura técnica y comunicación profesional',
        },
    ];

    return (
        <section id="about" className="py-20 bg-gray-50 dark:bg-slate-900">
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
                        Sobre <span className="gradient-text">Mí</span>
                    </h2>
                    <div className="w-20 h-1 portfolio-surface mx-auto rounded-full" />
                </motion.div>

                <div className="about-editorial">
                    <div>
                        <h3>Construyo, automatizo y despliego.</h3>
                        <p>
                            Finalicé las materias de Ingeniería de Sistemas y estoy en proceso de grado.
                            Mi perfil junior se enfoca en desarrollo de software, DevOps y cloud. En Litigando.com trabajé con pipelines de datos y aplicaciones en producción. En Accenture desarrollé automatizaciones, agentes internos y dashboards para proyectos TI.
                        </p>
                    </div>
                    <dl>
                        <div><dt>Software Engineering</dt><dd>Diseño APIs, desarrollo servicios backend e integro fuentes de datos.</dd></div>
                        <div><dt>DevOps</dt><dd>Configuro pipelines de integración continua con GitHub Actions y automatizo procesos con Python y Power Apps.</dd></div>
                        <div><dt>Cloud Computing</dt><dd>He desplegado servicios en Google Cloud y cuento con la certificación AWS Certified Cloud Practitioner.</dd></div>
                    </dl>
                </div>

                {/* Education */}
                <motion.div
                    variants={itemVariants}
                    className="mb-16"
                >
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                        <FiBookOpen className="w-6 h-6" />
                        Educación
                    </h3>
                    <div className="space-y-4">
                        {educationList.map((edu, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ x: 10 }}
                                className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md hover:shadow-lg transition-colors border-l-4 border-blue-500"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 dark:text-white">{edu.program}</h4>
                                        <p className="text-gray-600 dark:text-gray-400">{edu.school}</p>
                                    </div>
                                    <span className="text-sm px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
                                        {edu.year}
                                    </span>
                                </div>
                                {edu.status && (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                                        <span className="font-semibold">Estado:</span> {edu.status}
                                    </p>
                                )}
                                <p className="text-gray-700 dark:text-gray-300">
                                    <span className="font-semibold">Enfoque:</span> {edu.focus}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </motion.div>
        </section>
    );
};

export default About;