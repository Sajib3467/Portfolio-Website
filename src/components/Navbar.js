import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Terminal', href: '#terminal' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' }
    ];

    const scrollToSection = (href) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setIsMobileMenuOpen(false);
    };

    return ( <
        motion.nav className = { `navbar ${isScrolled ? 'scrolled' : ''}` }
        initial = {
            { y: -100 }
        }
        animate = {
            { y: 0 }
        }
        transition = {
            { duration: 0.5 }
        } >
        <
        div className = "navbar-container" >
        <
        motion.div className = "navbar-brand"
        whileHover = {
            { scale: 1.05 }
        }
        whileTap = {
            { scale: 0.95 }
        } >
        <
        span className = "brand-text" > { '<Sajib />' } < /span> < /
        motion.div >

        <
        div className = { `navbar-menu ${isMobileMenuOpen ? 'active' : ''}` } > {
            navItems.map((item, index) => ( <
                motion.button key = { item.label }
                className = "navbar-item"
                onClick = {
                    () => scrollToSection(item.href)
                }
                whileHover = {
                    { scale: 1.1 }
                }
                whileTap = {
                    { scale: 0.95 }
                }
                initial = {
                    { opacity: 0, y: -20 }
                }
                animate = {
                    { opacity: 1, y: 0 }
                }
                transition = {
                    { delay: index * 0.1 }
                } > { item.label } <
                /motion.button>
            ))
        } <
        /div>

        <
        motion.button className = "mobile-menu-toggle"
        onClick = {
            () => setIsMobileMenuOpen(!isMobileMenuOpen)
        }
        whileTap = {
            { scale: 0.95 }
        } >
        <
        span className = { `hamburger ${isMobileMenuOpen ? 'active' : ''}` } >
        <
        span > < /span> <
        span > < /span> <
        span > < /span> < /
        span > <
        /motion.button> < /
        div > <
        /motion.nav>
    );
};

export default Navbar;