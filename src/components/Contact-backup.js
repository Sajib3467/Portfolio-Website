import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });

            setTimeout(() => {
                setSubmitStatus('');
            }, 3000);
        }, 2000);
    };

    const contactInfo = [{
            icon: '📧',
            label: 'Email',
            value: 'sajib@example.com',
            link: 'mailto:sajib@example.com'
        },
        {
            icon: '📱',
            label: 'Phone',
            value: '+1 (555) 123-4567',
            link: 'tel:+15551234567'
        },
        {
            icon: '📍',
            label: 'Location',
            value: 'Dhaka, Bangladesh',
            link: '#'
        },
        {
            icon: '🔗',
            label: 'LinkedIn',
            value: 'linkedin.com/in/sajib',
            link: 'https://linkedin.com/in/sajib'
        }
    ];

    return ( <
        section id = "contact"
        className = "contact-section" >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Get In Touch < /h2> <
        p className = "section-subtitle" >
        Ready to start your next project ? Let 's build something amazing together! <
        /p> <
        /div>

        <
        div className = "contact-content" >
        <
        motion.div className = "contact-info"
        initial = {
            { opacity: 0, x: -50 } }
        whileInView = {
            { opacity: 1, x: 0 } }
        transition = {
            { duration: 0.8 } }
        viewport = {
            { once: true } } >
        <
        div className = "info-card" >
        <
        h3 > Let 's Connect</h3> <
        p >
        I 'm always interested in new opportunities and exciting projects. 
        Whether you have a question or just want to say hi, feel free to reach out!
        <
        /p>

        <
        div className = "contact-methods" > {
            contactInfo.map((info, index) => ( <
                motion.a key = { index }
                href = { info.link }
                className = "contact-method"
                whileHover = {
                    { scale: 1.05, x: 10 } }
                transition = {
                    { type: "spring", stiffness: 300 } } >
                <
                span className = "method-icon" > { info.icon } < /span> <
                div className = "method-info" >
                <
                span className = "method-label" > { info.label } < /span> <
                span className = "method-value" > { info.value } < /span> <
                /div> <
                /motion.a>
            ))
        } <
        /div>

        <
        div className = "social-links" >
        <
        h4 > Follow Me < /h4> <
        div className = "social-icons" >
        <
        motion.a href = "#"
        className = "social-icon"
        whileHover = {
            { scale: 1.2, rotate: 360 } }
        transition = {
            { type: "spring", stiffness: 300 } } >
        🐙
        <
        /motion.a> <
        motion.a href = "#"
        className = "social-icon"
        whileHover = {
            { scale: 1.2, rotate: 360 } }
        transition = {
            { type: "spring", stiffness: 300 } } >
        💼
        <
        /motion.a> <
        motion.a href = "#"
        className = "social-icon"
        whileHover = {
            { scale: 1.2, rotate: 360 } }
        transition = {
            { type: "spring", stiffness: 300 } } >
        🐦
        <
        /motion.a> <
        /div> <
        /div> <
        /div> <
        /motion.div>

        <
        motion.div className = "contact-form-container"
        initial = {
            { opacity: 0, x: 50 } }
        whileInView = {
            { opacity: 1, x: 0 } }
        transition = {
            { duration: 0.8, delay: 0.2 } }
        viewport = {
            { once: true } } >
        <
        form className = "contact-form"
        onSubmit = { handleSubmit } >
        <
        div className = "form-group" >
        <
        label htmlFor = "name" > Name * < /label> <
        input type = "text"
        id = "name"
        name = "name"
        value = { formData.name }
        onChange = { handleChange }
        required placeholder = "Your full name" /
        >
        <
        /div>

        <
        div className = "form-group" >
        <
        label htmlFor = "email" > Email * < /label> <
        input type = "email"
        id = "email"
        name = "email"
        value = { formData.email }
        onChange = { handleChange }
        required placeholder = "your.email@example.com" /
        >
        <
        /div>

        <
        div className = "form-group" >
        <
        label htmlFor = "subject" > Subject * < /label> <
        input type = "text"
        id = "subject"
        name = "subject"
        value = { formData.subject }
        onChange = { handleChange }
        required placeholder = "What's this about?" /
        >
        <
        /div>

        <
        div className = "form-group" >
        <
        label htmlFor = "message" > Message * < /label> <
        textarea id = "message"
        name = "message"
        rows = "6"
        value = { formData.message }
        onChange = { handleChange }
        required placeholder = "Tell me about your project..." >
        < /textarea> <
        /div>

        <
        motion.button type = "submit"
        className = { `submit-btn ${isSubmitting ? 'submitting' : ''}` }
        disabled = { isSubmitting }
        whileHover = {
            { scale: 1.05 } }
        whileTap = {
            { scale: 0.95 } } >
        {
            isSubmitting ? ( <
                >
                <
                span className = "spinner" > < /span>
                Sending... <
                />
            ) : ( <
                >
                <
                span > 🚀 < /span>
                Send Message <
                />
            )
        } <
        /motion.button>

        {
            submitStatus === 'success' && ( <
                motion.div className = "success-message"
                initial = {
                    { opacity: 0, y: 20 } }
                animate = {
                    { opacity: 1, y: 0 } } >
                ✅Message sent successfully!I 'll get back to you soon. <
                /motion.div>
            )
        } <
        /form> <
        /motion.div> <
        /div> <
        /div> <
        /section>
    );
};

export default Contact;