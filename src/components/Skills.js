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
                { name: 'HTML5', level: 95, color: '#E34F26', description: 'Semantic markup, accessibility, SEO' },
                { name: 'CSS3', level: 92, color: '#1572B6', description: 'Flexbox, Grid, Animations, Responsive Design' },
                { name: 'JavaScript', level: 90, color: '#F7DF1E', description: 'ES6+, DOM manipulation, Async/Await' },
                { name: 'React.js', level: 88, color: '#61DAFB', description: 'Hooks, Context, Redux, Component Design' },
                { name: 'Bootstrap', level: 85, color: '#7952B3', description: 'Responsive framework, Component library' },
                { name: 'Tailwind CSS', level: 80, color: '#38B2AC', description: 'Utility-first CSS framework' }
            ]
        },
        backend: {
            title: 'Backend Development',
            icon: '⚙️',
            skills: [
                { name: 'Python', level: 95, color: '#3776AB', description: 'Advanced OOP, Data structures, Web scraping, Automation' },
                { name: 'Django', level: 92, color: '#092E20', description: 'MVC, ORM, Authentication, Middleware, Admin, Signals' },
                { name: 'Django REST Framework', level: 90, color: '#ff1709', description: 'API development, Serializers, ViewSets, JWT, Permissions' },
                { name: 'Flask', level: 85, color: '#000000', description: 'Lightweight web framework, Blueprints, Extensions' },
                { name: 'FastAPI', level: 80, color: '#009688', description: 'Async programming, Auto API docs, Pydantic validation' },
                { name: 'Node.js', level: 75, color: '#339933', description: 'Server-side JavaScript, Express.js basics' },
                { name: 'RESTful APIs', level: 92, color: '#FF6B35', description: 'API design, Documentation, Testing, Versioning' },
                { name: 'GraphQL', level: 70, color: '#E10098', description: 'Query language, Schema design, Resolvers' }
            ]
        },
        database: {
            title: 'Database Systems',
            icon: '🗄️',
            skills: [
                { name: 'MySQL', level: 90, color: '#4479A1', description: 'Complex queries, Stored procedures, Optimization, Indexing' },
                { name: 'SQLite', level: 88, color: '#003B57', description: 'Embedded applications, Local storage, Mobile apps' },
                { name: 'PostgreSQL', level: 85, color: '#336791', description: 'Advanced features, JSON support, Full-text search' },
                { name: 'MongoDB', level: 78, color: '#47A248', description: 'NoSQL, Aggregation pipelines, Sharding' },
                { name: 'Redis', level: 75, color: '#DC382D', description: 'Caching, Session storage, Pub/Sub' },
                { name: 'Database Design', level: 88, color: '#FF8C00', description: 'Normalization, ER diagrams, Performance tuning' },
                { name: 'SQL Queries', level: 92, color: '#4169E1', description: 'Complex joins, Subqueries, Window functions' },
                { name: 'Firebase', level: 70, color: '#FFCA28', description: 'Real-time database, Authentication, Cloud functions' }
            ]
        },
        tools: {
            title: 'Tools & Technologies',
            icon: '🛠️',
            skills: [
                { name: 'Git/GitHub', level: 95, color: '#F05032', description: 'Version control, Branching, Pull requests, Actions' },
                { name: 'VS Code', level: 98, color: '#007ACC', description: 'Extensions, Debugging, IntelliSense, Productivity' },
                { name: 'Linux/Ubuntu', level: 88, color: '#FCC624', description: 'Command line, Server admin, Shell scripting' },
                { name: 'Docker', level: 78, color: '#2496ED', description: 'Containerization, Docker Compose, Deployment' },
                { name: 'Postman', level: 92, color: '#FF6C37', description: 'API testing, Collections, Automation, Documentation' },
                { name: 'PyCharm', level: 85, color: '#000000', description: 'Python IDE, Debugging, Code analysis' },
                { name: 'Nginx', level: 75, color: '#009639', description: 'Web server, Reverse proxy, Load balancing' },
                { name: 'AWS/Cloud', level: 70, color: '#FF9900', description: 'EC2, S3, RDS, Basic cloud deployment' },
                { name: 'Webpack', level: 72, color: '#8DD6F9', description: 'Module bundling, Build optimization' },
                { name: 'Figma', level: 80, color: '#F24E1E', description: 'UI/UX design, Prototyping, Design systems' }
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

    const SkillBar = ({ skill, index }) => (
        <motion.div 
            className="skill-item"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
        >
            <div className="skill-header">
                <div className="skill-info">
                    <h4 className="skill-name">{skill.name}</h4>
                    <p className="skill-description">{skill.description}</p>
                </div>
                <div className="skill-level">{skill.level}%</div>
            </div>

            <div className="skill-bar">
                <motion.div 
                    className="skill-progress"
                    style={{ backgroundColor: skill.color }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                />
            </div>

            <div className="skill-icons">
                <div 
                    className="skill-icon"
                    style={{ backgroundColor: skill.color }}
                />
            </div>
        </motion.div>
    );

    return (
        <section id="skills" className="skills-section" ref={ref}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Technical Skills</h2>
                    <p className="section-subtitle">
                        A comprehensive overview of my technical expertise and proficiency levels
                    </p>
                </div>

                <motion.div 
                    className="skills-container"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    <div className="skills-navigation" style={{ zIndex: 10 }}>
                        {Object.entries(skillCategories).map(([key, category]) => (
                            <motion.button
                                key={key}
                                className={`nav-btn ${activeCategory === key ? 'active' : ''}`}
                                onClick={() => {
                                    console.log('Clicked category:', key);
                                    setActiveCategory(key);
                                }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                style={{ zIndex: 20, position: 'relative' }}
                            >
                                <span className="nav-icon">{category.icon}</span>
                                <span className="nav-text">{category.title}</span>
                            </motion.button>
                        ))}
                    </div>

                    <motion.div 
                        className="skills-content"
                        key={activeCategory}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="category-header">
                            <h3 className="category-title">
                                {skillCategories[activeCategory].icon} {skillCategories[activeCategory].title}
                            </h3>
                            <p style={{ fontSize: '12px', color: '#888' }}>Active: {activeCategory}</p>
                        </div>

                        <div className="skills-grid">
                            {skillCategories[activeCategory].skills.map((skill, index) => (
                                <SkillBar
                                    key={skill.name}
                                    skill={skill}
                                    index={index}
                                />
                            ))}
                        </div>
                    </motion.div>

                    <motion.div 
                        className="skills-summary"
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: 1, duration: 0.8 }}
                    >
                        <div className="summary-card">
                            <h4>💡 Continuous Learning</h4>
                            <p>
                                Always staying updated with the latest technologies and best practices. 
                                Currently exploring AI/ML integration and advanced Django patterns.
                            </p>
                        </div>

                        <div className="summary-card">
                            <h4>🚀 Problem Solving</h4>
                            <p>
                                Passionate about solving complex problems with efficient, scalable solutions. 
                                Love optimizing database performance and creating user-friendly APIs.
                            </p>
                        </div>

                        <div className="summary-card">
                            <h4>🤝 Collaboration</h4>
                            <p>
                                Experience working in agile teams, conducting code reviews, and mentoring junior developers. 
                                Strong believer in clean code and comprehensive documentation.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;