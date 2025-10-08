import React from 'react';
import './App.css';

function App() {
    return ( <
        div className = "App" >
        <
        header style = {
            {
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '20px'
            }
        } >
        <
        h1 style = {
            {
                fontSize: '4rem',
                background: 'linear-gradient(135deg, #00ff88, #0088ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '20px'
            }
        } > 🚀Sajib 's Portfolio <
        /h1>

        <
        div style = {
            {
                background: 'rgba(0, 255, 136, 0.1)',
                border: '1px solid #00ff88',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '600px',
                margin: '20px 0'
            }
        } >
        <
        h2 > ✅React App is Working! < /h2> <
        p > Full Stack Developer specializing in: < /p> <
        div style = {
            { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '20px' } } >
        <
        span style = {
            { background: '#00ff88', color: '#0a0a0a', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > HTML5 < /span> <
        span style = {
            { background: '#0088ff', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > CSS3 < /span> <
        span style = {
            { background: '#ff8800', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > JavaScript < /span> <
        span style = {
            { background: '#61dafb', color: '#0a0a0a', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > React < /span> <
        span style = {
            { background: '#306', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > Python < /span> <
        span style = {
            { background: '#092e20', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > Django < /span> <
        span style = {
            { background: '#4479a1', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > MySQL < /span> <
        span style = {
            { background: '#003b57', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' } } > SQLite < /span> <
        /div> <
        /div>

        <
        div style = {
            { marginTop: '30px' } } >
        <
        button style = {
            {
                background: 'linear-gradient(135deg, #00ff88, #0088ff)',
                color: '#0a0a0a',
                border: 'none',
                padding: '15px 30px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                margin: '10px'
            }
        }
        onClick = {
            () => alert('Portfolio is loading... React components are working!') } >
        Test React Functionality <
        /button> <
        /div>

        <
        div style = {
            { marginTop: '40px', fontSize: '14px', opacity: '0.8' } } >
        <
        p > 🖥️ < strong > Local: < /strong> http:/ / localhost: 3000 < /p> <
        p > 🌐 < strong > Network: < /strong> http:/ / 192.168 .1 .140: 3000 < /p> <
        /div> <
        /header> <
        /div>
    );
}

export default App;