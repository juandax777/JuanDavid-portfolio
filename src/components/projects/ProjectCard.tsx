import React from 'react';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

interface Project {
    id: number;
    name: string;
    description: string;
    technologies: string[];
    status?: string;
    link?: string;
    repositories?: { label: string; url: string }[];
}

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const isCompleted = project.status === 'Completado';

    return (
        <article className="project-entry">
            <div>
                <h3>{project.name}</h3>
                {project.status && (
                    <p className="project-status">
                        {isCompleted && <FiCheckCircle aria-hidden="true" />}
                        {project.status}
                    </p>
                )}
            </div>
            <div>
                <p>{project.description}</p>
                <ul className="project-stack" aria-label="Tecnologías">
                    {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
            </div>
            {project.repositories && (
                <ul aria-label={`Repositorios de ${project.name}`}>
                    {project.repositories.map(({ label, url }) => (
                        <li key={url}>
                            <a href={url} aria-label={`Ver código de ${label} en GitHub`}>
                                {label} <FiArrowRight aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            )}
            {project.link && (
                <a href={project.link} aria-label={`Ver código de ${project.name} en GitHub`}>
                    Ver código <FiArrowRight aria-hidden="true" />
                </a>
            )}
        </article>
    );
};

export default ProjectCard;
