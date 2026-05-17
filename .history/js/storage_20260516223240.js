// Simple localStorage wrapper for portfolio data
class PortfolioStorage {
    static saveProject(project) {
        const projects = this.getProjects();
        projects.push(project);
        localStorage.setItem('projects', JSON.stringify(projects));
    }
    
    static getProjects() {
        return JSON.parse(localStorage.getItem('projects') || '[]');
    }
    
    static deleteProject(id) {
        const projects = this.getProjects();
        const filtered = projects.filter(p => p.id !== id);
        localStorage.setItem('projects', JSON.stringify(filtered));
    }
    
    static saveContact(contact) {
        const contacts = this.getContacts();
        contacts.push(contact);
        localStorage.setItem('contactSubmissions', JSON.stringify(contacts));
    }
    
    static getContacts() {
        return JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    }
    
    static clearAll() {
        localStorage.removeItem('projects');
        localStorage.removeItem('contactSubmissions');
    }
}

// Export for use in other files
if (typeof window !== 'undefined') {
    window.PortfolioStorage = PortfolioStorage;
}