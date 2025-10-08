import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import './Hero.css';

const Hero = () => {
    const typedRef = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedRef.current, {
            strings: [
                'Full Stack Developer',
                'React Specialist',
                'Python Developer',
                'Django Expert',
                'Database Architect',
                'Problem Solver'
            ],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });

        return () => typed.destroy();
    }, []);

    const scrollToContact = () => {
        const element = document.querySelector('#contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToProjects = () => {
        const element = document.querySelector('#projects');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return ( <
        section id = "home"
        className = "hero" >
        <
        div className = "hero-container" >
        <
        div className = "hero-content" >
        <
        motion.div className = "hero-text"
        initial = {
            { opacity: 0, y: 50 } }
        animate = {
            { opacity: 1, y: 0 } }
        transition = {
            { duration: 0.8 } } >
        <
        div className = "hero-greeting" >
        <
        span className = "greeting-text" > Hello, I 'm</span> <
        /div>

        <
        h1 className = "hero-name" >
        <
        span className = "name-first" > Sajib < /span> <
        /h1>

        <
        div className = "hero-role" >
        <
        span className = "role-prefix" > { '<' } < /span> <
        span ref = { typedRef }
        className = "role-typed" > < /span> <
        span className = "role-suffix" > { ' />' } < /span> <
        /div>

        <
        p className = "hero-description" >
        Passionate full - stack developer crafting exceptional digital experiences with modern technologies.Specialized in React, Python, Django, and database design. <
        /p>

        <
        div className = "hero-cta" >
        <
        motion.button className = "btn btn-primary"
        onClick = { scrollToContact }
        whileHover = {
            { scale: 1.05 } }
        whileTap = {
            { scale: 0.95 } } >
        Get In Touch <
        /motion.button>

        <
        motion.button className = "btn btn-outline"
        onClick = { scrollToProjects }
        whileHover = {
            { scale: 1.05 } }
        whileTap = {
            { scale: 0.95 } } >
        View My Work <
        /motion.button> <
        /div> <
        /motion.div>

        <
        motion.div className = "hero-visual"
        initial = {
            { opacity: 0, scale: 0.8 } }
        animate = {
            { opacity: 1, scale: 1 } }
        transition = {
            { duration: 0.8, delay: 0.2 } } >
        <
        div className = "code-window" >
        <
        div className = "window-header" >
        <
        div className = "window-controls" >
        <
        span className = "control close" > < /span> <
        span className = "control minimize" > < /span> <
        span className = "control maximize" > < /span> <
        /div> <
        div className = "window-title" > developer.js < /div> <
        /div> <
        div className = "window-content" >
        <
        div className = "code-line" >
        <
        span className = "line-number" > 1 < /span> <
        span className = "code-text" >
        <
        span className = "keyword" >
        const < /span> <
        span className = "variable" > developer < /span> <
        span className = "operator" > = < /span> <
        span className = "bracket" > { '{' } < /span> <
        /span> <
        /div> <
        div className = "code-line" >
        <
        span className = "line-number" > 2 < /span> <
        span className = "code-text" >
        <
        span className = "property" > name < /span> <
        span className = "operator" >: < /span> <
        span className = "string" > 'Sajib' < /span> <
        span className = "operator" > , < /span> <
        /span> <
        /div> <
        div className = "code-line" >
        <
        span className = "line-number" > 3 < /span> <
        span className = "code-text" >
        <
        span className = "property" > skills < /span> <
        span className = "operator" >: [ < /span> <
            span className = "string" > 'React' < /span> <
            span className = "operator" > , < /span> <
            span className = "string" > 'Python' < /span> <
            span className = "operator" >
        ], < /span> <
        /span> <
        /div> <
        div className = "code-line" >
        <
        span className = "line-number" > 4 < /span> <
        span className = "code-text" >
        <
        span className = "property" > passion < /span> <
        span className = "operator" >: < /span> <
        span className = "string" > 'Building Amazing Apps' < /span> <
        /span> <
        /div> <
        div className = "code-line" >
        <
        span className = "line-number" > 5 < /span> <
        span className = "code-text" >
        <
        span className = "bracket" > { '};' } < /span> <
        /span> <
        /div> <
        /div> <
        /div> <
        /motion.div> <
        /div>

        <
        motion.div className = "scroll-indicator"
        initial = {
            { opacity: 0 } }
        animate = {
            { opacity: 1 } }
        transition = {
            { delay: 1.5 } } >
        <
        div className = "scroll-mouse" >
        <
        div className = "scroll-wheel" > < /div> <
        /div> <
        span > Scroll Down < /span> <
        /motion.div> <
        /div> <
        /section>
    );
};

export default Hero;