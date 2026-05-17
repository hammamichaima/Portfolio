// Portfolio configuration data
const PORTFOLIO_DATA = {
    brand: "Your Name",
    title: "Full Stack Developer",
    email: "your@email.com",
    
    // Add your personal information here
    about: "Passionate developer creating amazing web experiences.",
    
    // Social links
    social: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourusername",
        twitter: "https://twitter.com/yourusername"
    },
    
    // Skills
    skills: [
        "JavaScript", "React", "Node.js", "Python", 
        "HTML/CSS", "MongoDB", "Git", "AWS"
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_DATA;
}