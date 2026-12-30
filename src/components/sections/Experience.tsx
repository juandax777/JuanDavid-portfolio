import React from 'react';

const experience = [
    {
        employer: 'Accenture',
        role: 'Infra Managed Service New Associate',
        period: 'Jul 2026 – Dic 2026',
        work: [
            'Diseñé automatizaciones con Microsoft Power Apps para reducir tareas manuales en procesos operativos.',
            'Configuré agentes en Microsoft Copilot Studio para consultas, interacciones y procesos internos.',
            'Desarrollé y mantuve dashboards en Power BI para el seguimiento de proyectos TI.',
        ],
    },
    {
        employer: 'Litigando.com',
        role: 'Auxiliar de Desarrollo Operacional',
        period: 'Mar 2024 – Jul 2025',
        work: [
            'Diseñé pipelines en Python para extraer y transformar datos operacionales.',
            'Apoyé la operación de aplicaciones y máquinas virtuales en producción.',
            'Optimicé consultas SQL con planes de ejecución e índices e integré APIs REST y GraphQL.',
            'Participé en el desarrollo de un sistema de deduplicación con redes neuronales y coincidencia aproximada.',
        ],
    },
];

const Experience: React.FC = () => (
    <section id="experience">
        <div className="container">
            <header><h2 className="text-4xl md:text-5xl">Experiencia</h2></header>
            <div className="project-list">
                {experience.map(({ employer, role, period, work }) => (
                    <article className="project-entry cv-entry" key={employer}>
                        <div>
                            <h3>{employer}</h3>
                            <p>{role}</p>
                            <p>{period}</p>
                        </div>
                        <ul className="cv-points">
                            {work.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default Experience;
