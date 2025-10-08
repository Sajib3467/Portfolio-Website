import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
    const { ref, inView } = useInView({
        threshold: 0.3,
        triggerOnce: true
    });

    const stats = [
        { number: '3+', label: 'Years Experience' },
        { number: '15+', label: 'Projects Completed' },
        { number: '8+', label: 'Technologies Mastered' },
        { number: '100%', label: 'Client Satisfaction' }
    ];

    return ( <
        section id = "about"
        className = "about-section"
        ref = { ref } >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > About Me < /h2> <
        p className = "section-subtitle" >
        Passionate developer crafting digital experiences <
        /p> <
        /div>

        <
        div className = "about-content" >
        <
        motion.div className = "about-text"
        initial = {
            { opacity: 0, x: -50 } }
        animate = { inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 } }
        transition = {
            { duration: 0.8 } } >
        <
        div className = "text-block" >
        <
        h3 > 🚀My Journey < /h3> <
        p >
        I 'm a passionate full-stack developer with over 3 years of experience 
        creating robust web applications.My journey began with curiosity about how websites work, which led me to master both frontend and backend technologies. <
        /p> <
        /div>

        <
        div className = "text-block" >
        <
        h3 > 💡What I Do < /h3> <
        p >
        I specialize in building scalable web applications using modern technologies like React, Python, and Django.From responsive user interfaces to robust database architectures, I handle the complete development lifecycle. <
        /p> <
        /div>

        <
        div className = "text-block" >
        <
        h3 > 🎯My Approach < /h3> <
        p >
        I believe in writing clean, maintainable code and creating user - centered designs.Every project is an opportunity to solve real problems and deliver exceptional digital experiences that make a difference. <
        /p> <
        /div> <
        /motion.div>

        <
        motion.div className = "about-visual"
        initial = {
            { opacity: 0, x: 50 } }
        animate = { inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 } }
        transition = {
            { duration: 0.8, delay: 0.2 } } >
        <
        div className = "developer-card" >
        <
        div className = "card-header" >
        <
        div className = "avatar" >
        <
        span > 👨‍💻 < /span> <
        /div> <
        div className = "info" >
        <
        h4 > Sajib < /h4> <
        p > Full Stack Developer < /p> <
        /div> <
        /div> <
        div className = "card-content" >
        <
        div className = "status" >
        <
        span className = "status-dot" > < /span>
        Available
        for new projects <
        /div> <
        div className = "quick-facts" >
        <
        div className = "fact" >
        <
        span className = "icon" > 📍 < /span> <
        span > Based in Bangladesh < /span> <
        /div> <
        div className = "fact" >
        <
        span className = "icon" > ☕ < /span> <
        span > Coffee enthusiast < /span> <
        /div> <
        div className = "fact" >
        <
        span className = "icon" > 🎯 < /span> <
        span > Problem solver < /span> <
        /div> <
        /div> <
        /div> <
        /div> <
        /motion.div> <
        /div>

        <
        motion.div className = "stats-grid"
        initial = {
            { opacity: 0, y: 50 } }
        animate = { inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 } }
        transition = {
            { duration: 0.8, delay: 0.4 } } >
        {
            stats.map((stat, index) => ( <
                motion.div key = { index }
                className = "stat-card"
                whileHover = {
                    { scale: 1.05 } } >
                <
                div className = "stat-number" > { stat.number } < /div> <
                div className = "stat-label" > { stat.label } < /div> <
                /motion.div>
            ))
        } <
        /motion.div> <
        /div> <
        /section>
    );
};

export default About;