import React, { useEffect } from 'react';
import ProjectCard from '../components/projects/ProjectCard';
import { earlierProjects, featuredProjects } from '../data/projects';

const Projects: React.FC = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, []);

    return (
        <div className="container project-index">
            <h1 className="text-3xl font-bold mb-6">Proyectos</h1>
            <section className="pt-4 pb-10">
                <h2 className="text-xl mb-4">Proyectos destacados</h2>
                <div className="project-list">
                    {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
            </section>
            <section className="pt-4 pb-0">
                <h2 className="text-xl mb-4">Proyectos anteriores</h2>
                <div className="project-list">
                    {earlierProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
            </section>
        </div>
    );
};

export default Projects;