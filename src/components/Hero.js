import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const typedRef = useRef(null);

    useEffect(() => {
        // Typed.js এর বদলে simple text rotation
        const roles = [
            'Full Stack Developer',
            'Python Developer',
            'Django Specialist',
            'React Developer',
            'Web Developer'
        ];

        let currentIndex = 0;
        let currentText = '';
        let isDeleting = false;

        const typeWriter = () => {
            const current = roles[currentIndex];

            if (isDeleting) {
                currentText = current.substring(0, currentText.length - 1);
            } else {
                currentText = current.substring(0, currentText.length + 1);
            }

            if (typedRef.current) {
                typedRef.current.textContent = currentText;
            }

            let speed = isDeleting ? 50 : 100;

            if (!isDeleting && currentText === current) {
                speed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && currentText === '') {
                isDeleting = false;
                currentIndex = (currentIndex + 1) % roles.length;
                speed = 500;
            }

            setTimeout(typeWriter, speed);
        };

        typeWriter();
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.querySelector(sectionId);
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
            { opacity: 0, y: 50 }
        }
        animate = {
            { opacity: 1, y: 0 }
        }
        transition = {
            { duration: 0.8 }
        } >
        <
        div className = "hero-greeting" >
        <
        span className = "wave" > 👋 < /span> Hello, I'm < /
        div >

        <
        h1 className = "hero-name" >
        <
        span className = "name-first" > Sajib < /span> < /
        h1 >

        <
        div className = "hero-role" >
        <
        span className = "role-prefix" > { '<' } < /span> <
        span ref = { typedRef }
        className = "role-typed" >
        <
        /span> <
        span className = "role-suffix" > { ' />' } < /span> < /
        div >

        <
        p className = "hero-description" >
        Passionate Full Stack Developer specializing in Python, Django, React, and creating innovative web solutions. <
        /p>

        <
        div className = "hero-cta" >
        <
        motion.button className = "btn btn-primary"
        onClick = {
            () => scrollToSection('#contact')
        }
        whileHover = {
            { scale: 1.05 }
        }
        whileTap = {
            { scale: 0.95 }
        } >
        Get In Touch <
        /motion.button>

        <
        motion.button className = "btn btn-outline"
        onClick = {
            () => scrollToSection('#projects')
        }
        whileHover = {
            { scale: 1.05 }
        }
        whileTap = {
            { scale: 0.95 }
        } >
        View My Work <
        /motion.button> < /
        div > <
        /motion.div>

        <
        motion.div className = "hero-image"
        initial = {
            { opacity: 0, x: 50 }
        }
        animate = {
            { opacity: 1, x: 0 }
        }
        transition = {
            { duration: 0.8, delay: 0.2 }
        } >
        <
        div className = "hero-avatar" > { /* Replace 'your-photo.jpg' with your actual photo filename */ } <
        img src = "/images/profile.jpg"
        alt = "Sajib - Full Stack Developer"
        className = "avatar-image"
        onError = {
            (e) => {
                // Fallback to placeholder if image not found
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
            }
        }
        /> <
        div className = "avatar-placeholder"
        style = {
            { display: 'none' }
        } >
        <
        span className = "avatar-text" > { '<S/>' } < /span> < /
        div > <
        div className = "avatar-glow" > < /div> < /
        div >

        <
        div className = "floating-elements" >
        <
        div className = "floating-element"
        style = {
            { '--delay': '0s' }
        } > 💻 < /div> <
        div className = "floating-element"
        style = {
            { '--delay': '1s' }
        } > 🚀 < /div> <
        div className = "floating-element"
        style = {
            { '--delay': '2s' }
        } > ⚡ < /div> <
        div className = "floating-element"
        style = {
            { '--delay': '3s' }
        } > 🎯 < /div> < /
        div > <
        /motion.div> < /
        div >

        <
        motion.div className = "hero-scroll-indicator"
        initial = {
            { opacity: 0 }
        }
        animate = {
            { opacity: 1 }
        }
        transition = {
            { duration: 0.8, delay: 1 }
        } >
        <
        div className = "scroll-mouse" >
        <
        div className = "scroll-wheel" > < /div> < /
        div > <
        span className = "scroll-text" > Scroll to explore < /span> < /
        motion.div > <
        /div> < /
        section >
    );
};

export default Hero;