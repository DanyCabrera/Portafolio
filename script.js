// Scroll reveal animation
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.experience-item, .service-item, .skill-category, .certificate-item, .education-item, .language-item');
    const elementObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        elementObserver.observe(el);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }

    // Project Modal
    const projectsData = {
        graduat: {
            title: 'GraduaT - Sistema de Gestión Académica',
            image: 'assets/graduat.png',
            description: 'El proyecto GraduaT nace con el objetivo de mejorar el proceso de evaluación y seguimiento académico en las instituciones educativas, ofreciendo una plataforma digital moderna, accesible y automatizada. Su fin principal es centralizar la gestión académica de alumnos, maestros, directores, y supervisores dentro de un entorno unificado, donde cada rol cuente con herramientas adaptadas a sus necesidades.',
            technologies: ['REACT + VITE + TS', 'JAVASCRIPT', 'MATERIAL UI', 'NODEJS', 'EXPRESS', 'MONGODB', 'JWT AUTH']
        },
        tortulingo: {
            title: 'Tortulingo - Plataforma Educativa',
            image: 'assets/tortulingo.png',
            description: 'Este proyecto es una plataforma educativa interactiva diseñada para enseñar conceptos básicos de lenguaje y comunicación. La plataforma está estructurada en diferentes niveles de dificultad, desde principiante hasta avanzado, y utiliza tecnologías web modernas para crear una experiencia de aprendizaje atractiva y efectiva.',
            technologies: ['HTML5', 'CSS3', 'JAVASCRIPT', 'BOOTSTRAP', 'API lectura de foto']
        },
        multidb: {
            title: 'CRUD MultiDB - Gestión de Empleados',
            image: 'assets/MultiDB.png',
            description: 'Este proyecto es una aplicación web que permite gestionar información de empleados utilizando tres diferentes sistemas de bases de datos simultáneamente. Proporciona una interfaz unificada para realizar operaciones CRUD (Create, Read, Update, Delete) y gestionar respaldos de datos.',
            technologies: ['NODEJS', 'EXPRESS', 'MYSQL', 'SQLSERVER', 'ORACLE', 'HTML5', 'CSS3', 'BOOTSTRAP', 'JAVASCRIPT']
        }
    };

    const modal = document.getElementById('projectModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTechnologies = document.getElementById('modalTechnologies');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');

    // Open modal
    document.querySelectorAll('.work-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-project');
            const project = projectsData[projectId];
            
            if (project) {
                modalImage.src = project.image;
                modalImage.alt = project.title;
                modalTitle.textContent = project.title;
                modalDescription.textContent = project.description;
                
                // Clear and add technologies
                modalTechnologies.innerHTML = '';
                project.technologies.forEach(tech => {
                    const tag = document.createElement('span');
                    tag.className = 'tech-tag-modal';
                    tag.textContent = tech;
                    modalTechnologies.appendChild(tag);
                });
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

});