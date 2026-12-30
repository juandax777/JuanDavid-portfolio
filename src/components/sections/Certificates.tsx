import React from 'react';

const credentials = [
    {
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services Training and Certification',
        dates: 'Nov 2026 · Vigente hasta el 3 de noviembre de 2029',
        badgeImage: 'https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png',
        badgeInfo: 'https://www.credly.com/badges/63ebe3f5-6213-482b-a8f0-2b369f991d94/public_url',
    },
    {
        title: 'OpenAI Cyber Solutions Practitioner',
        issuer: 'OpenAI',
        dates: 'Sep 2026 · Vigente hasta el 30 de septiembre de 2027',
    },
    {
        title: 'AWS Serverless Demonstrated',
        issuer: 'Amazon Web Services Training and Certification',
        dates: 'May 2026',
        link: 'https://www.credly.com/badges/d37c22b6-3722-4da4-a556-895c2bf13006/public_url',
    },
    {
        title: 'AWS Cloud Solutions Architect Specialization',
        issuer: 'Amazon Web Services · Coursera',
        dates: 'Abr 2026',
        link: 'https://coursera.org/verify/professional-cert/7PXT6HCQOT99',
    },
];

const Certificates: React.FC = () => (
    <section id="certificates">
        <div className="container">
            <header><h2 className="text-4xl md:text-5xl">Certificaciones</h2></header>
            <div className="project-list">
                {credentials.map(({ title, issuer, dates, link, badgeImage, badgeInfo }) => (
                    <article className="project-entry" key={title}>
                        <h3>{title}</h3>
                        <div><p>{issuer}</p><p>{dates}</p></div>
                        {badgeImage && badgeInfo && (
                            <a href={badgeInfo} aria-label={`Verificar mi credencial de ${title} en Credly`}>
                                <img src={badgeImage} alt="" width="96" height="96" loading="lazy" />
                            </a>
                        )}
                        {link && <a href={link} aria-label={`Verificar ${title}`}>Verificar</a>}
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default Certificates;
