import React from 'react';
import { FiArrowDown, FiCloud, FiCode, FiGithub, FiGitBranch, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const disciplines = [
    { title: 'Software Engineering', detail: 'APIs y microservicios con Python y Java', icon: FiCode },
    { title: 'DevOps', detail: 'CI con GitHub Actions y Docker Compose', icon: FiGitBranch },
    { title: 'Cloud Computing', detail: 'Despliegue en Google Cloud · Certificación AWS', icon: FiCloud },
];

const Hero: React.FC = () => (
    <section className="practice-hero" aria-labelledby="home-title">
        <div className="container">
            <div className="practice-opening">
                <div className="practice-identity">
                    <p>Juan David Rozo Fernández</p>
                    <a href="#about"><FiMapPin aria-hidden="true" /> Bogotá, Colombia</a>
                </div>
                <div>
                    <h1 id="home-title">Del código<br />a la nube.</h1>
                    <p className="practice-intro">
                        Desarrollo APIs con FastAPI y Spring Boot, automatizo entregas con GitHub Actions y despliego servicios en Google Cloud.
                    </p>
                    <div className="profile-actions">
                        <a className="btn-primary" href="#projects">Ver proyectos <FiArrowDown aria-hidden="true" /></a>
                        <a className="btn-outline" href="#contact">Contáctame</a>
                    </div>
                </div>
                <div className="practice-links" aria-label="Enlaces de contacto">
                    <a href="https://github.com/juandax777" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub aria-hidden="true" /></a>
                    <a href="https://linkedin.com/in/juan-david-rozo-fer" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin aria-hidden="true" /></a>
                    <a href="mailto:rozojuanm10@gmail.com" aria-label="Correo electrónico"><FiMail aria-hidden="true" /></a>
                    <a href="tel:+573224017526" aria-label="Teléfono"><FiPhone aria-hidden="true" /></a>
                </div>
            </div>
            <ul className="practice-disciplines">
                {disciplines.map(({ title, detail, icon: Icon }) => (
                    <li key={title}>
                        <div className="practice-discipline">
                            <Icon aria-hidden="true" />
                            <span><strong>{title}</strong><span>{detail}</span></span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Hero;
