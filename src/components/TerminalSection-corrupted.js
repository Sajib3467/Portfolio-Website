import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './TerminalSection.css';

const TerminalSection = () => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState([
        { type: 'info', text: 'Welcome to Sajib\'s Interactive Terminal!' },
        { type: 'info', text: 'Type "help" to see available commands.' },
        { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
    ]);
    // const [isTyping, setIsTyping] = useState(false);
    const terminalRef = useRef(null);

    const commands = {
        help: {
            description: 'Show available commands',
            output: [
                'Available commands:',
                '  help        - Show this help message',
                '  about       - Learn about Sajib',
                '  skills      - View technical skills',
                '  projects    - List recent projects',
                '  contact     - Get contact information',
                '  experience  - View work experience',
                '  education   - Academic background',
                '  whoami      - Current user info',
                '  clear       - Clear terminal',
                '  matrix      - Enter the matrix...',
                '  joke        - Random developer joke',
                '  portfolio   - Open portfolio sections'
            ]
        },
        about: {
            description: 'Learn about Sajib',
            output: [
                'About Sajib:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                'Full Stack Developer passionate about creating',
                'innovative web applications and solving complex',
                'problems with elegant code.',
                '',
                'Specializing in:',
                '• Frontend: HTML5, CSS3, JavaScript, React.js, Bootstrap',
                '• Backend: Python, Django, Django REST Framework, Flask',
                '• Database: MySQL, SQLite, PostgreSQL, MongoDB',
                '• Tools: Git/GitHub, VS Code, Linux, Docker, Postman',
                '• Always learning new technologies and best practices!'
            ]
        },
        skills: {
            description: 'View technical skills',
            output: [
                'Technical Skills:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                'Frontend Development:',
                '  ████████████████████ HTML5/CSS3      95%',
                '  ██████████████████   JavaScript      90%',
                '  █████████████████    React.js        88%',
                '  ████████████████     Bootstrap       85%',
                '',
                'Backend Development:',
                '  ████████████████████ Python          95%',
                '  ██████████████████   Django          92%',
                '  ████████████████     Django REST     90%',
                '  ███████████████      Flask           85%',
                '',
                'Database & Tools:',
                '  ██████████████████   MySQL           90%',
                '  █████████████████    SQLite          88%',
                '  ████████████████     PostgreSQL      80%',
                '  ████████████████████ Git/GitHub      95%',
                '  ███████████████████  VS Code         98%',
                '  ████████████████     Linux/Ubuntu    85%'
            ]
        },
        projects: {
            description: 'List recent projects',
            output: [
                'Recent Projects:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                '[1] E-Commerce Platform',
                '    └─ React + Django + MySQL',
                '    └─ Full-featured online store',
                '',
                '[2] Task Management App',
                '    └─ React + Django REST API',
                '    └─ Real-time collaboration features',
                '',
                '[3] Portfolio Website',
                '    └─ React + Framer Motion',
                '    └─ Interactive terminal interface',
                '',
                '[4] Blog Platform',
                '    └─ Django + SQLite',
                '    └─ Content management system',
                '',
                'Type "portfolio" to navigate to projects section.'
            ]
        },
        contact: {
            description: 'Get contact information',
            output: [
                'Contact Information:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                '📧 Email: sajib@example.com',
                '🔗 LinkedIn: linkedin.com/in/sajib',
                '🐙 GitHub: github.com/sajib',
                '🌐 Portfolio: sajib-portfolio.com',
                '📱 Phone: +1 (555) 123-4567',
                '',
                'Let\'s connect and build something amazing together!'
            ]
        },
        experience: {
            description: 'View work experience',
            output: [
                'Work Experience:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                '🏢 Senior Full Stack Developer',
                '   TechCorp Inc. | 2022 - Present',
                '   • Led development of 5+ web applications',
                '   • Mentored junior developers',
                '   • Improved system performance by 40%',
                '',
                '🏢 Full Stack Developer',
                '   WebSolutions LLC | 2020 - 2022',
                '   • Built responsive web applications',
                '   • Integrated third-party APIs',
                '   • Collaborated with cross-functional teams',
                '',
                '🏢 Junior Developer',
                '   StartupXYZ | 2019 - 2020',
                '   • Developed frontend components',
                '   • Wrote unit tests',
                '   • Participated in code reviews'
            ]
        },
        education: {
            description: 'Academic background',
            output: [
                'Education:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                '🎓 Bachelor of Science in Computer Science',
                '   Tech University | 2015 - 2019',
                '   • Major: Software Engineering',
                '   • GPA: 3.8/4.0',
                '   • Relevant Coursework:',
                '     - Data Structures & Algorithms',
                '     - Database Management Systems',
                '     - Web Development',
                '     - Software Engineering Principles',
                '',
                '📜 Certifications:',
                '   • AWS Certified Developer',
                '   • React Developer Certification',
                '   • Django Advanced Concepts'
            ]
        },
        whoami: {
            description: 'Current user info',
            output: [
                'Current User: visitor',
                'Host: sajib-portfolio',
                'Status: Exploring portfolio',
                'Privilege Level: Guest',
                'Location: Terminal Interface',
                'Session: Interactive Demo'
            ]
        },
        matrix: {
            description: 'Enter the matrix',
            output: [
                '🔴 Entering the Matrix...',
                '🔴 Wake up, Neo...',
                '🔴 The Matrix has you...',
                '🔴 Follow the white rabbit...',
                '',
                '⚡ Just kidding! Welcome back to reality! ⚡',
                '',
                'This portfolio is built with:',
                '• React.js for dynamic interactions',
                '• Framer Motion for smooth animations',
                '• CSS3 for stunning visuals',
                '• Lots of coffee and dedication ☕'
            ]
        },
        joke: {
            description: 'Random developer joke',
            output: null // Will be set dynamically
        },
        clear: {
            description: 'Clear terminal',
            output: null // Special handling
        },
        portfolio: {
            description: 'Navigate to portfolio sections',
            output: [
                'Portfolio Navigation:',
                '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
                'Use these commands to jump to sections:',
                '• scroll-to-about     - About section',
                '• scroll-to-skills    - Skills section',
                '• scroll-to-projects  - Projects section',
                '• scroll-to-contact   - Contact section',
                '',
                'Or simply scroll down to explore! 👇'
            ]
        }
    };

    const jokes = [
        'Why do programmers prefer dark mode? Because light attracts bugs! 🐛',
        'How many programmers does it take to change a light bulb? None. It\'s a hardware problem! 💡',
        'Why don\'t programmers like nature? It has too many bugs! 🌿',
        'What\'s a programmer\'s favorite hangout place? Foo Bar! 🍺',
        'Why do Java developers wear glasses? Because they can\'t C#! 👓',
        'What do you call a programmer from Finland? Nerdic! 🇫🇮',
        'Why did the programmer quit his job? He didn\'t get arrays! 📊'
    ];

    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [output]);

    // const simulateTyping = async (text, delay = 50) => {
    //   setIsTyping(true);
    //   for (let i = 0; i <= text.length; i++) {
    //     setInput(text.slice(0, i));
    //     await new Promise(resolve => setTimeout(resolve, delay));
    //   }
    //   setIsTyping(false);
    // };

    const executeCommand = async(cmd) => {
        const command = cmd.toLowerCase().trim();

        // Add command to output
        setOutput(prev => [...prev, { type: 'command', text: `visitor@sajib-portfolio:~$ ${cmd}` }]);

        if (command === 'clear') {
            setTimeout(() => {
                setOutput([
                    { type: 'info', text: 'Terminal cleared.' },
                    { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
                ]);
            }, 500);
            return;
        }

        if (command === 'joke') {
            const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
            setOutput(prev => [
                ...prev,
                { type: 'success', text: randomJoke },
                { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
            ]);
            return;
        }

        // Handle scroll commands
        if (command.startsWith('scroll-to-')) {
            const section = command.replace('scroll-to-', '');
            const element = document.querySelector(`#${section}`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                setOutput(prev => [
                    ...prev,
                    { type: 'success', text: `Navigating to ${section} section...` },
                    { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
                ]);
            } else {
                setOutput(prev => [
                    ...prev,
                    { type: 'error', text: `Section "${section}" not found.` },
                    { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
                ]);
            }
            return;
        }

        if (commands[command]) {
            const commandOutput = commands[command].output;
            const newOutput = commandOutput.map(line => ({ type: 'result', text: line }));

            setOutput(prev => [
                ...prev,
                ...newOutput,
                { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
            ]);
        } else {
            setOutput(prev => [
                ...prev,
                { type: 'error', text: `Command not found: ${cmd}` },
                { type: 'info', text: 'Type "help" to see available commands.' },
                { type: 'prompt', text: 'visitor@sajib-portfolio:~$ ' }
            ]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            executeCommand(input);
            setInput('');
        }
    };

    const quickCommands = ['help', 'about', 'skills', 'projects', 'contact'];

    return ( <
        section id = "terminal"
        className = "terminal-section" >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Interactive Terminal < /h2> <
        p className = "section-subtitle" >
        Experience my portfolio through a unique command - line interface <
        /p> <
        /div>

        <
        motion.div className = "terminal-container"
        initial = {
            { opacity: 0, y: 50 } }
        whileInView = {
            { opacity: 1, y: 0 } }
        transition = {
            { duration: 0.8 } }
        viewport = {
            { once: true } } >
        <
        div className = "terminal-window" >
        <
        div className = "terminal-header" >
        <
        div className = "terminal-controls" >
        <
        span className = "control close" > < /span> <
        span className = "control minimize" > < /span> <
        span className = "control maximize" > < /span> <
        /div> <
        div className = "terminal-title" > sajib @portfolio: ~ < /div> <
        /div>

        <
        div className = "terminal-body"
        ref = { terminalRef } > {
            output.map((line, index) => ( <
                div key = { index }
                className = { `terminal-line ${line.type}` } > { line.text } <
                /div>
            ))
        }

        <
        form onSubmit = { handleSubmit }
        className = "terminal-input-form" >
        <
        span className = "terminal-prompt" > visitor @sajib - portfolio: ~$ < /span> <
        input type = "text"
        value = { input }
        onChange = {
            (e) => setInput(e.target.value) }
        className = "terminal-input"
        placeholder = "Type a command..."
        autoComplete = "off"
        spellCheck = "false" /
        >
        <
        span className = "cursor" > | < /span> <
        /form> <
        /div> <
        /div>

        <
        div className = "quick-commands" >
        <
        h3 > Quick Commands: < /h3> <
        div className = "command-buttons" > {
            quickCommands.map(cmd => ( <
                motion.button key = { cmd }
                className = "command-btn"
                onClick = {
                    () => {
                        setInput(cmd);
                        executeCommand(cmd);
                        setInput('');
                    }
                }
                whileHover = {
                    { scale: 1.05 } }
                whileTap = {
                    { scale: 0.95 } } >
                { cmd } <
                /motion.button>
            ))
        } <
        /div> <
        /div> <
        /motion.div> <
        /div> <
        /section>
    );
};

export default TerminalSection;