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
    const [showSuccess, setShowSuccess] = useState(false);

    const { ref, inView } = useInView({
        threshold: 0.3,
        triggerOnce: true
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Create mailto link with form data
            const subject = encodeURIComponent(formData.subject || 'Contact from Portfolio');
            const body = encodeURIComponent(
                `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n` +
                `Subject: ${formData.subject}\n\n` +
                `Message:\n${formData.message}`
            );

            const mailtoLink = `mailto:sajib35671@gmail.com?subject=${subject}&body=${body}`;

            // Open email client
            window.open(mailtoLink, '_blank');

            // Show success message
            setIsSubmitting(false);
            setShowSuccess(true);
            setFormData({ name: '', email: '', subject: '', message: '' });

            setTimeout(() => setShowSuccess(false), 5000);
        } catch (error) {
            console.error('Error sending email:', error);
            setIsSubmitting(false);
            alert('Sorry, there was an error sending your message. Please try again or contact directly at sajib35671@gmail.com');
        }
    };

    const contactMethods = [{
            icon: '📧',
            label: 'Email',
            value: 'sajib35671@gmail.com',
            href: 'mailto:sajib35671@gmail.com'
        },
        {
            icon: '📱',
            label: 'Phone',
            value: '+880 131 491 7051',
            href: 'tel:+8801314917051'
        },
        {
            icon: '📍',
            label: 'Location',
            value: 'Bogura, Bangladesh',
            href: 'https://www.google.com/maps/place/Shibganj+Upazila/@25.0173577,89.1518298,11z/data=!3m1!4b1!4m6!3m5!1s0x39fcfbeae95cc525:0x9d75ee25dd6c9145!8m2!3d25.002018!4d89.3219218!16s%2Fm%2F02phbt7?entry=ttu&g_ep=EgoyMDI1MTAwNC4wIKXMDSoASAFQAw%3D%3D'
        },
        {
            icon: '💼',
            label: 'LinkedIn',
            value: 'linkedin.com/in/sajib-dev',
            href: 'https://www.linkedin.com/in/sajib-ahmed-516a60333/'
        }
    ];

    return ( <
        section id = "contact"
        className = "contact-section"
        ref = { ref } >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Get In Touch < /h2> <
        p className = "section-subtitle" >
        Ready to start your next project ? Let 's build something amazing together! < /
        p > <
        /div>

        <
        motion.div className = "contact-content"
        initial = {
            { opacity: 0, y: 50 }
        }
        animate = { inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 } }
        transition = {
            { duration: 0.8 }
        } >
        <
        div className = "contact-info" >
        <
        div className = "info-card" >
        <
        h3 > Let 's Work Together</h3> <
        p >
        I 'm always interested in new opportunities and exciting projects. 
        Whether you need a full - stack developer
        for your team or want to discuss a collaboration,
        I 'd love to hear from you! < /
        p >

        <
        div className = "contact-methods" > {
            contactMethods.map((method, index) => ( <
                motion.a key = { index }
                href = { method.href }
                className = "contact-method"
                whileHover = {
                    { scale: 1.02 }
                }
                whileTap = {
                    { scale: 0.98 }
                }
                target = { method.href.startsWith('http') ? '_blank' : '_self' }
                rel = { method.href.startsWith('http') ? 'noopener noreferrer' : '' } >
                <
                div className = "method-icon" > { method.icon } < /div> <
                div className = "method-info" >
                <
                div className = "method-label" > { method.label } < /div> <
                div className = "method-value" > { method.value } < /div> < /
                div > <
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
        motion.a href = "https://github.com/Sajib3467"
        className = "social-icon"
        whileHover = {
            { scale: 1.1 }
        }
        target = "_blank"
        rel = "noopener noreferrer" > 🐙
        <
        /motion.a> <
        motion.a href = "https://www.linkedin.com/in/sajib-ahmed-516a60333/"
        className = "social-icon"
        whileHover = {
            { scale: 1.1 }
        }
        target = "_blank"
        rel = "noopener noreferrer" > 💼
        <
        /motion.a> <
        motion.a href = "https://twitter.com/sajib_dev"
        className = "social-icon"
        whileHover = {
            { scale: 1.1 }
        }
        target = "_blank"
        rel = "noopener noreferrer" > 🐦
        <
        /motion.a> <
        motion.a href = "https://www.facebook.com/sajib.ahmed.948312"
        className = "social-icon"
        whileHover = {
            { scale: 1.1 }
        }
        target = "_blank"
        rel = "noopener noreferrer" > 📘
        <
        /motion.a> < /
        div > <
        /div> < /
        div > <
        /div>

        <
        div className = "contact-form-container" >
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
        onChange = { handleInputChange }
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
        onChange = { handleInputChange }
        required placeholder = "your.email@example.com" /
        >
        <
        /div>

        <
        div className = "form-group" >
        <
        label htmlFor = "subject" > Subject < /label> <
        input type = "text"
        id = "subject"
        name = "subject"
        value = { formData.subject }
        onChange = { handleInputChange }
        placeholder = "What's this about?" /
        >
        <
        /div>

        <
        div className = "form-group" >
        <
        label htmlFor = "message" > Message * < /label> <
        textarea id = "message"
        name = "message"
        value = { formData.message }
        onChange = { handleInputChange }
        required rows = "6"
        placeholder = "Tell me about your project or opportunity..." /
        >
        <
        /div>

        <
        motion.button type = "submit"
        className = { `submit-btn ${isSubmitting ? 'submitting' : ''}` }
        disabled = { isSubmitting }
        whileHover = {!isSubmitting ? { scale: 1.02 } : {} }
        whileTap = {!isSubmitting ? { scale: 0.98 } : {} } > {
            isSubmitting ? ( <
                >
                <
                div className = "spinner" > < /div>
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
            showSuccess && ( <
                motion.div className = "success-message"
                initial = {
                    { opacity: 0, y: 20 }
                }
                animate = {
                    { opacity: 1, y: 0 }
                } > ✅Thank you!Your email client should open now.Please send the message to reach me at sajib35671 @gmail.com <
                /motion.div>
            )
        } <
        /form> < /
        div > <
        /motion.div> < /
        div > <
        /section>
    );
};

export default Contact;