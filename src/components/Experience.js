import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Experience.css';

const Experience = () => {
    const { ref, inView } = useInView({
        threshold: 0.3,
        triggerOnce: true
    });

    const experiences = [{
            id: 1,
            title: "Senior Full Stack Developer",
            company: "TechCorp Inc.",
            period: "2022 - Present",
            type: "Full-time",
            description: "Leading development of enterprise web applications and mentoring junior developers.",
            achievements: [
                "Led team of 5 developers on major e-commerce platform",
                "Improved application performance by 40%",
                "Implemented CI/CD pipeline reducing deployment time by 60%",
                "Mentored 3 junior developers to mid-level positions"
            ],
            technologies: ["React", "Django", "PostgreSQL", "AWS", "Docker"]
        },
        {
            id: 2,
            title: "Full Stack Developer",
            company: "WebSolutions LLC",
            period: "2020 - 2022",
            type: "Full-time",
            description: "Developed responsive web applications and integrated third-party APIs.",
            achievements: [
                "Built 10+ responsive web applications",
                "Integrated payment gateways and APIs",
                "Reduced bug reports by 35% through rigorous testing",
                "Collaborated with UX team on user-centered designs"
            ],
            technologies: ["JavaScript", "Python", "MySQL", "REST APIs", "Git"]
        },
        {
            id: 3,
            title: "Junior Developer",
            company: "StartupXYZ",
            period: "2019 - 2020",
            type: "Full-time",
            description: "Developed frontend components and participated in agile development processes.",
            achievements: [
                "Contributed to 5 successful product launches",
                "Wrote comprehensive unit tests achieving 85% coverage",
                "Participated in daily standups and sprint planning",
                "Learned modern development practices and tools"
            ],
            technologies: ["HTML", "CSS", "JavaScript", "React", "SQLite"]
        }
    ];

    return ( <
        section id = "experience"
        className = "experience-section"
        ref = { ref } >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Work Experience < /h2> <
        p className = "section-subtitle" >
        My professional journey and key achievements <
        /p> <
        /div>

        <
        div className = "timeline" > {
            experiences.map((exp, index) => ( <
                motion.div key = { exp.id }
                className = "timeline-item"
                initial = {
                    { opacity: 0, x: index % 2 === 0 ? -50 : 50 } }
                animate = { inView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 } }
                transition = {
                    { duration: 0.8, delay: index * 0.2 } } >
                <
                div className = "timeline-content" >
                <
                div className = "experience-card" >
                <
                div className = "card-header" >
                <
                div className = "title-section" >
                <
                h3 className = "job-title" > { exp.title } < /h3> <
                div className = "company-info" >
                <
                span className = "company" > { exp.company } < /span> <
                span className = "job-type" > { exp.type } < /span> <
                /div> <
                /div> <
                div className = "period" > { exp.period } < /div> <
                /div>

                <
                p className = "job-description" > { exp.description } < /p>

                <
                div className = "achievements" >
                <
                h4 > Key Achievements: < /h4> <
                ul > {
                    exp.achievements.map((achievement, idx) => ( <
                        li key = { idx } > { achievement } < /li>
                    ))
                } <
                /ul> <
                /div>

                <
                div className = "technologies" >
                <
                h4 > Technologies Used: < /h4> <
                div className = "tech-tags" > {
                    exp.technologies.map((tech, idx) => ( <
                        span key = { idx }
                        className = "tech-tag" > { tech } < /span>
                    ))
                } <
                /div> <
                /div> <
                /div> <
                /div>

                <
                div className = "timeline-marker" >
                <
                div className = "marker-icon" > 💼 < /div> <
                /div> <
                /motion.div>
            ))
        } <
        /div> <
        /div> <
        /section>
    );
};

export default Experience;