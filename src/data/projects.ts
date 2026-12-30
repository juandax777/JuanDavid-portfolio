export const featuredProjects = [
    {
        id: 4,
        name: 'Airport Services',
        description: 'Microservicios para consultar aeropuertos de Colombia, gestionar itinerarios y procesar notificaciones. Implementé arquitectura hexagonal con FastAPI y eventos con RabbitMQ. Configuré CI con GitHub Actions, Ruff, pytest y Trivy, y preparé Terraform para AWS ECS Fargate, ECR, RDS y Amazon MQ.',
        technologies: ['FastAPI', 'PostgreSQL', 'RabbitMQ', 'Docker Compose', 'GitHub Actions', 'Terraform'],
        status: 'Despliegue en AWS en preparación',
        link: 'https://github.com/juandax777/Airport-Service',
    },
    {
        id: 5,
        name: 'Microservicios de facturación y pagos',
        description: 'Proyecto grupal para el sector energético. Contribuí al desarrollo y las pruebas de servicios de facturación y pagos con Java 17, Spring Boot y PostgreSQL, y a su despliegue en Google Cloud.',
        technologies: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Maven', 'Google Cloud'],
        status: 'Desplegado en Google Cloud',
        repositories: [
            { label: 'Pagos', url: 'https://github.com/ylizzr/SmartGrid-payment' },
            { label: 'Frontend', url: 'https://github.com/ylizzr/SmartGrid-frontend' },
            { label: 'Autenticación', url: 'https://github.com/ylizzr/SmartGrid-auth' },
        ],
    },
    {
        id: 6,
        name: 'Aplicación educativa de análisis dermatológico',
        description: 'Desarrollé en Django el flujo de consentimiento, carga e historial de imágenes. Integré modelos de segmentación de Roboflow y procesamiento con Pillow y NumPy para visualizar regiones de la imagen.',
        technologies: ['Django', 'Roboflow', 'Pillow', 'NumPy', 'Supabase Storage', 'SQLite'],
        status: 'En desarrollo',
        link: 'https://github.com/juandax777/Detector-VIH-Django',
    },
];

export const earlierProjects = [
    {
        id: 1,
        name: 'Parqueadero',
        description: 'Sistema de gestión de parqueadero con 20 espacios, costo de 100 pesos por minuto y almacenamiento local de datos. Interfaz completa para registrar entrada/salida de vehículos.',
        technologies: ['Java', 'Swing', 'File I/O'],
        status: 'Completado',
        link: 'https://github.com/juandax777/Parqueadero',
    },
    {
        id: 2,
        name: 'Gestionador de Apuestas Deportes',
        description: 'Aplicación para gestionar apuestas deportivas. Permite crear, consultar y gestionar apuestas con diferentes eventos y deportes.',
        technologies: ['Java', 'OOP', 'UI/UX'],
        status: 'Completado',
        link: 'https://github.com/juandax777/Gestionador-de-Apuestas-Deportes',
    },
    {
        id: 3,
        name: 'ClaseSoftspring',
        description: 'Proyecto de clase usando Spring Framework. Implementación de una aplicación backend con Spring Boot siguiendo buenas prácticas de arquitectura.',
        technologies: ['Java', 'Spring Boot', 'Spring Framework'],
        status: 'Completado',
        link: 'https://github.com/juandax777/ClaseSoftspring',
    },
];
