import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './ScrollProgress.css';

const ScrollProgress = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / scrollHeight) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', updateScrollProgress);
        updateScrollProgress(); // Initial call

        return () => window.removeEventListener('scroll', updateScrollProgress);
    }, []);

    return ( <
        div className = "scroll-progress-container" >
        <
        motion.div className = "scroll-progress-bar"
        style = {
            { width: `${scrollProgress}%` } }
        initial = {
            { width: 0 } }
        animate = {
            { width: `${scrollProgress}%` } }
        transition = {
            { type: "spring", stiffness: 400, damping: 40 } }
        />

        <
        div className = "scroll-indicators" >
        <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 0 ? 1 : 0.3 } } >
        <
        span > 🏠 < /span> <
        /div> <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 15 ? 1 : 0.3 } } >
        <
        span > 👋 < /span> <
        /div> <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 30 ? 1 : 0.3 } } >
        <
        span > ⚡ < /span> <
        /div> <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 45 ? 1 : 0.3 } } >
        <
        span > 💻 < /span> <
        /div> <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 60 ? 1 : 0.3 } } >
        <
        span > 🚀 < /span> <
        /div> <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 80 ? 1 : 0.3 } } >
        <
        span > 💼 < /span> <
        /div> <
        div className = "indicator-dot"
        style = {
            { opacity: scrollProgress > 90 ? 1 : 0.3 } } >
        <
        span > 📧 < /span> <
        /div> <
        /div> <
        /div>
    );
};

export default ScrollProgress;