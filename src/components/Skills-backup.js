import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Skills.css';

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState('frontend');
    const { ref, inView } = useInView({
        threshold: 0.3,
        triggerOnce: true
    });

    const skillCategories = {
        frontend: {
            title: 'Frontend Development',
            icon: '🎨',
            skills: [
                { name: 'HTML5', level: 95, color: '#E34F26', description: 'Semantic markup, accessibility' },
                { name: 'CSS3', level: 90, color: '#1572B6', description: 'Flexbox, Grid, Animations' },
                { name: 'JavaScript', level: 88, color: '#F7DF1E', description: 'ES6+, DOM manipulation' },
                { name: 'React.js', level: 85, color: '#61DAFB', description: 'Hooks, Context, Redux' }
            ]
        },
        backend: {
            title: 'Backend Development',
            icon: '⚙️',
            skills: [
                { name: 'Python', level: 95, color: '#3776AB', description: 'Advanced OOP, Data structures, Algorithms' },
                { name: 'Django', level: 92, color: '#092E20', description: 'REST APIs, Authentication, ORM, Middleware' },
                { name: 'Django REST Framework', level: 90, color: '#ff1709', description: 'API development, Serializers, ViewSets' },
                { name: 'Flask', level: 80, color: '#000000', description: 'Lightweight web framework' },
                { name: 'FastAPI', level: 75, color: '#009688', description: 'Async programming, API docs' },
                { name: 'Node.js', level: 70, color: '#339933', description: 'Express, RESTful services' }
            ]
        },
        database: {
            title: 'Database Management',
            icon: '🗄️',
            skills: [
                { name: 'MySQL', level: 85, color: '#4479A1', description: 'Complex queries, optimization' },
                { name: 'SQLite', level: 80, color: '#003B57', description: 'Embedded applications' },
                { name: 'PostgreSQL', level: 75, color: '#336791', description: 'Advanced features' },
                { name: 'MongoDB', level: 65, color: '#47A248', description: 'NoSQL, aggregation' }
            ]
        },
        tools: {
            title: 'Tools & Technologies',
            icon: '🛠️',
            skills: [
                { name: 'Git/GitHub', level: 90, color: '#F05032', description: 'Version control, CI/CD' },
                { name: 'VS Code', level: 95, color: '#007ACC', description: 'Extensions, debugging' },
                { name: 'Docker', level: 70, color: '#2496ED', description: 'Containerization' },
                { name: 'Linux', level: 80, color: '#FCC624', description: 'Command line, server admin' }
            ]
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 200
            }
        }
    };

    const SkillBar = ({ skill, index }) => ( <
        motion.div className = "skill-item"
        variants = { itemVariants }
        whileHover = {
            { scale: 1.02 } } >
        <
        div className = "skill-header" >
        <
        div className = "skill-info" >
        <
        h4 className = "skill-name" > { skill.name } < /h4> <
        p className = "skill-description" > { skill.description } < /p> <
        /div> <
        div className = "skill-level" > { skill.level } % < /div> <
        /div>

        <
        div className = "skill-bar" >
        <
        motion.div className = "skill-progress"
        style = {
            { backgroundColor: skill.color } }
        initial = {
            { width: 0 } }
        animate = { inView ? { width: `${skill.level}%` } : { width: 0 } }
        transition = {
            { duration: 1.5, delay: index * 0.2, ease: "easeOut" } }
        /> <
        /div>

        <
        div className = "skill-icons" >
        <
        div className = "skill-icon"
        style = {
            { backgroundColor: skill.color } }
        /> <
        /div> <
        /motion.div>
    );

    return ( <
        section id = "skills"
        className = "skills-section"
        ref = { ref } >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Technical Skills < /h2> <
        p className = "section-subtitle" >
        A comprehensive overview of my technical expertise and proficiency levels <
        /p> <
        /div>

        <
        motion.div className = "skills-container"
        variants = { containerVariants }
        initial = "hidden"
        animate = { inView ? "visible" : "hidden" } >
        <
        div className = "skills-navigation" > {
            Object.entries(skillCategories).map(([key, category]) => ( <
                motion.button key = { key }
                className = { `nav-btn ${activeCategory === key ? 'active' : ''}` }
                onClick = {
                    () => setActiveCategory(key) }
                whileHover = {
                    { scale: 1.05 } }
                whileTap = {
                    { scale: 0.95 } } >
                <
                span className = "nav-icon" > { category.icon } < /span> <
                span className = "nav-text" > { category.title } < /span> <
                /motion.button>
            ))
        } <
        /div>

        <
        motion.div className = "skills-content"
        key = { activeCategory }
        initial = {
            { opacity: 0, x: 20 } }
        animate = {
            { opacity: 1, x: 0 } }
        transition = {
            { duration: 0.5 } } >
        <
        div className = "category-header" >
        <
        h3 className = "category-title" > { skillCategories[activeCategory].icon } { skillCategories[activeCategory].title } <
        /h3> <
        /div>

        <
        div className = "skills-grid" > {
            skillCategories[activeCategory].skills.map((skill, index) => ( <
                SkillBar key = { skill.name }
                skill = { skill }
                index = { index }
                />
            ))
        } <
        /div> <
        /motion.div>

        <
        motion.div className = "skills-summary"
        initial = {
            { opacity: 0, y: 20 } }
        animate = { inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 } }
        transition = {
            { delay: 1, duration: 0.8 } } >
        <
        div className = "summary-card" >
        <
        h4 > 💡Continuous Learning < /h4> <
        p >
        Always staying updated with the latest technologies and best practices.Currently exploring AI / ML integration and cloud technologies. <
        /p> <
        /div>

        <
        div className = "summary-card" >
        <
        h4 > 🚀Problem Solving < /h4> <
        p >
        Passionate about solving complex problems with efficient, scalable solutions.Love optimizing performance and creating user - friendly experiences. <
        /p> <
        /div>

        <
        div className = "summary-card" >
        <
        h4 > 🤝Collaboration < /h4> <
        p >
        Experience working in agile teams, conducting code reviews, and mentoring junior developers.Strong believer in clean code and documentation. <
        /p> <
        /div> <
        /motion.div> <
        /motion.div> <
        /div> <
        /section>
    );
};

export default Skills;