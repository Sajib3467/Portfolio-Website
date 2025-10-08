import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Projects.css';

const Projects = () => {
    const { ref, inView } = useInView({
        threshold: 0.1,
        triggerOnce: true
    });

    const projects = [{
            id: 1,
            title: "E-Commerce Platform",
            description: "Full-featured online store with user authentication, shopping cart, payment integration, and admin dashboard. Built with React frontend and Django backend.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
            technologies: ["React", "Django", "MySQL", "Stripe API", "Redux"],
            features: ["User authentication", "Payment processing", "Inventory management", "Order tracking"],
            github: "https://github.com/sajib/ecommerce-platform",
            live: "https://sajib-ecommerce.netlify.app",
            category: "Full Stack"
        },
        {
            id: 2,
            title: "Task Management App",
            description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
            image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
            technologies: ["React", "Django REST", "WebSocket", "SQLite", "Material-UI"],
            features: ["Real-time collaboration", "Drag & drop", "File attachments", "Progress tracking"],
            github: "https://github.com/sajib/task-manager",
            live: "https://sajib-tasks.netlify.app",
            category: "Web App"
        },
        {
            id: 3,
            title: "Personal Blog Platform",
            description: "Content management system with rich text editor, comment system, and SEO optimization. Features include post scheduling and analytics.",
            image: "https://images.unsplash.com/photo-1486312338219-ce68e2c6de64?w=600&h=400&fit=crop",
            technologies: ["Django", "Python", "PostgreSQL", "TinyMCE", "Bootstrap"],
            features: ["Rich text editor", "Comment system", "SEO optimization", "Analytics dashboard"],
            github: "https://github.com/sajib/blog-platform",
            live: "https://sajib-blog.herokuapp.com",
            category: "CMS"
        },
        {
            id: 4,
            title: "Restaurant Management System",
            description: "Complete restaurant management solution with menu management, order processing, inventory tracking, and sales analytics.",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
            technologies: ["Django", "MySQL", "Chart.js", "PDF Generation", "Bootstrap"],
            features: ["Menu management", "Order processing", "Inventory tracking", "Sales reports"],
            github: "https://github.com/sajib/restaurant-management",
            live: "https://sajib-restaurant.herokuapp.com",
            category: "Enterprise"
        },
        {
            id: 5,
            title: "Weather Dashboard",
            description: "Interactive weather application with location-based forecasts, historical data visualization, and severe weather alerts.",
            image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
            technologies: ["React", "Chart.js", "OpenWeather API", "Geolocation"],
            features: ["Location detection", "7-day forecast", "Weather alerts", "Data visualization"],
            github: "https://github.com/sajib/weather-dashboard",
            live: "https://sajib-weather.netlify.app",
            category: "API Integration"
        },
        {
            id: 6,
            title: "Student Management System",
            description: "Complete academic management system with student records, grade tracking, attendance management, and report generation.",
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop",
            technologies: ["Django", "MySQL", "Chart.js", "PDF Reports", "Bootstrap"],
            features: ["Student records", "Grade management", "Attendance tracking", "Report generation"],
            github: "https://github.com/sajib/student-management",
            live: "https://sajib-student.herokuapp.com",
            category: "Education"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100
            }
        }
    };

    const ProjectCard = ({ project, index }) => ( <
        motion.div className = "project-card"
        variants = { cardVariants }
        whileHover = {
            { y: -10, scale: 1.02 }
        }
        transition = {
            { type: "spring", stiffness: 300 }
        } >
        <
        div className = "project-image" >
        <
        img src = { project.image }
        alt = { project.title }
        /> <
        div className = "project-overlay" >
        <
        div className = "project-links" >
        <
        motion.a href = { project.github }
        className = "project-link"
        whileHover = {
            { scale: 1.1 }
        }
        whileTap = {
            { scale: 0.9 }
        }
        target = "_blank"
        rel = "noopener noreferrer" >
        <
        span > 📂 < /span>
        Code <
        /motion.a> <
        motion.a href = { project.live }
        className = "project-link"
        whileHover = {
            { scale: 1.1 }
        }
        whileTap = {
            { scale: 0.9 }
        }
        target = "_blank"
        rel = "noopener noreferrer" >
        <
        span > 🚀 < /span>
        Live <
        /motion.a> < /
        div > <
        /div> < /
        div >

        <
        div className = "project-content" >
        <
        div className = "project-header" >
        <
        h3 className = "project-title" > { project.title } < /h3> <
        span className = "project-category" > { project.category } < /span> < /
        div >

        <
        p className = "project-description" > { project.description } < /p>

        <
        div className = "project-features" >
        <
        h4 > Key Features: < /h4> <
        ul > {
            project.features.map((feature, idx) => ( <
                li key = { idx } > { feature } < /li>
            ))
        } <
        /ul> < /
        div >

        <
        div className = "project-technologies" > {
            project.technologies.map((tech, idx) => ( <
                span key = { idx }
                className = "tech-tag" > { tech } < /span>
            ))
        } <
        /div> < /
        div > <
        /motion.div>
    );

    return ( <
        section id = "projects"
        className = "projects-section"
        ref = { ref } >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Featured Projects < /h2> <
        p className = "section-subtitle" >
        A showcase of my recent work demonstrating full - stack development skills <
        /p> < /
        div >

        <
        motion.div className = "projects-grid"
        variants = { containerVariants }
        initial = "hidden"
        animate = { inView ? "visible" : "hidden" } > {
            projects.map((project, index) => ( <
                ProjectCard key = { project.id }
                project = { project }
                index = { index }
                />
            ))
        } <
        /motion.div>

        <
        motion.div className = "projects-cta"
        initial = {
            { opacity: 0, y: 30 }
        }
        animate = { inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 } }
        transition = {
            { delay: 1.5, duration: 0.8 }
        } >
        <
        h3 > Want to see more ? < /h3> <
        p > Check out my GitHub
        for additional projects and contributions < /p> <
        motion.a href = "https://github.com/Sajib3467"
        className = "btn btn-primary"
        whileHover = {
            { scale: 1.05 }
        }
        whileTap = {
            { scale: 0.95 }
        }
        target = "_blank"
        rel = "noopener noreferrer" >
        <
        span > 🐙 < /span>
        View GitHub Profile <
        /motion.a> < /
        motion.div > <
        /div> < /
        section >
    );
};

export default Projects;