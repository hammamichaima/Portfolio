// Base de données simple et robuste avec localStorage
class SimpleDB {
    constructor() {
        this.projectsKey = 'portfolio_projects_v2';
        this.messagesKey = 'portfolio_messages_v2';
        this.logsKey = 'portfolio_logs_v2';
        
        // Initialiser les données si elles n'existent pas
        this.initializeData();
    }

    initializeData() {
        if (!localStorage.getItem(this.projectsKey)) {
            localStorage.setItem(this.projectsKey, JSON.stringify([]));
        }
        if (!localStorage.getItem(this.messagesKey)) {
            localStorage.setItem(this.messagesKey, JSON.stringify([]));
        }
        if (!localStorage.getItem(this.logsKey)) {
            localStorage.setItem(this.logsKey, JSON.stringify([]));
        }
        Logger.info('Simple database initialized');
    }

    // PROJETS
    async saveProject(projectData) {
        try {
            const projects = this.getProjects();
            const project = {
                ...projectData,
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            projects.push(project);
            localStorage.setItem(this.projectsKey, JSON.stringify(projects));
            
            Logger.success('Project saved successfully', { id: project.id, title: project.title });
            return project.id;
        } catch (error) {
            Logger.error('Failed to save project', { error: error.message });
            throw error;
        }
    }

    getProjects() {
        try {
            const projects = JSON.parse(localStorage.getItem(this.projectsKey) || '[]');
            return projects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch (error) {
            Logger.error('Failed to get projects', { error: error.message });
            return [];
        }
    }

    async updateProject(id, projectData) {
        try {
            const projects = this.getProjects();
            const index = projects.findIndex(p => p.id === id);
            
            if (index === -1) {
                throw new Error('Project not found');
            }
            
            projects[index] = {
                ...projects[index],
                ...projectData,
                updatedAt: new Date().toISOString()
            };
            
            localStorage.setItem(this.projectsKey, JSON.stringify(projects));
            Logger.success('Project updated successfully', { id, title: projectData.title });
        } catch (error) {
            Logger.error('Failed to update project', { error: error.message });
            throw error;
        }
    }

    async deleteProject(id) {
        try {
            const projects = this.getProjects();
            const filtered = projects.filter(p => p.id !== id);
            
            localStorage.setItem(this.projectsKey, JSON.stringify(filtered));
            Logger.success('Project deleted successfully', { id });
        } catch (error) {
            Logger.error('Failed to delete project', { error: error.message });
            throw error;
        }
    }

    // MESSAGES
    async saveMessage(messageData) {
        try {
            const messages = this.getMessages();
            const message = {
                ...messageData,
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                createdAt: new Date().toISOString()
            };
            
            messages.push(message);
            localStorage.setItem(this.messagesKey, JSON.stringify(messages));
            
            Logger.success('Message saved successfully', { id: message.id });
            return message.id;
        } catch (error) {
            Logger.error('Failed to save message', { error: error.message });
            throw error;
        }
    }

    getMessages() {
        try {
            const messages = JSON.parse(localStorage.getItem(this.messagesKey) || '[]');
            return messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch (error) {
            Logger.error('Failed to get messages', { error: error.message });
            return [];
        }
    }

    async deleteMessage(id) {
        try {
            const messages = this.getMessages();
            const filtered = messages.filter(m => m.id !== id);
            
            localStorage.setItem(this.messagesKey, JSON.stringify(filtered));
            Logger.success('Message deleted successfully', { id });
        } catch (error) {
            Logger.error('Failed to delete message', { error: error.message });
            throw error;
        }
    }

    // EXPORT
    async exportData() {
        try {
            const data = {
                projects: this.getProjects(),
                messages: this.getMessages(),
                exportDate: new Date().toISOString(),
                version: '2.0'
            };
            
            const dataStr = JSON.stringify(data, null, 2);
            const blob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `portfolio_backup_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            Logger.success('Data exported successfully');
        } catch (error) {
            Logger.error('Failed to export data', { error: error.message });
            throw error;
        }
    }

    async exportToProfessionalPDF() {
        try {
            const projects = this.getProjects();
            
            const htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>Portfolio Professionnel</title>
                    <style>
                        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
                        
                        * { margin: 0; padding: 0; box-sizing: border-box; }
                        
                        body { 
                            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                            line-height: 1.6; 
                            color: #1a202c; 
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            min-height: 100vh;
                        }
                        
                        .container {
                            max-width: 900px;
                            margin: 0 auto;
                            background: white;
                            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                            border-radius: 20px;
                            overflow: hidden;
                        }
                        
                        .header { 
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                            padding: 4rem 3rem;
                            text-align: center;
                            position: relative;
                        }
                        
                        .header::before {
                            content: '';
                            position: absolute;
                            top: 0;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="%23ffffff" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
                        }
                        
                        .header h1 { 
                            font-size: 3.5rem;
                            font-weight: 800;
                            margin-bottom: 1rem;
                            position: relative;
                            z-index: 2;
                        }
                        
                        .header .subtitle {
                            font-size: 1.3rem;
                            opacity: 0.9;
                            font-weight: 300;
                            position: relative;
                            z-index: 2;
                        }
                        
                        .content {
                            padding: 3rem;
                        }
                        
                        .section {
                            margin-bottom: 4rem;
                        }
                        
                        .section-title {
                            font-size: 2.2rem;
                            font-weight: 700;
                            color: #667eea;
                            margin-bottom: 2rem;
                            padding-bottom: 0.5rem;
                            border-bottom: 3px solid #f093fb;
                            position: relative;
                        }
                        
                        .project { 
                            background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
                            border: 1px solid #e2e8f0;
                            border-radius: 15px;
                            padding: 2.5rem;
                            margin-bottom: 2.5rem;
                            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                            position: relative;
                            overflow: hidden;
                        }
                        
                        .project::before {
                            content: '';
                            position: absolute;
                            top: 0;
                            left: 0;
                            right: 0;
                            height: 4px;
                            background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
                        }
                        
                        .project-title { 
                            color: #2d3748;
                            font-size: 1.8rem;
                            font-weight: 700;
                            margin-bottom: 1rem;
                        }
                        
                        .project-description { 
                            color: #4a5568;
                            font-size: 1.1rem;
                            line-height: 1.7;
                            margin-bottom: 1.5rem;
                        }
                        
                        .project-meta {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            flex-wrap: wrap;
                            gap: 1rem;
                            margin-top: 1.5rem;
                            padding-top: 1.5rem;
                            border-top: 1px solid #e2e8f0;
                        }
                        
                        .project-link { 
                            color: #667eea;
                            text-decoration: none;
                            font-weight: 600;
                            padding: 0.5rem 1rem;
                            background: rgba(102, 126, 234, 0.1);
                            border-radius: 8px;
                            transition: all 0.3s ease;
                        }
                        
                        .project-date {
                            color: #718096;
                            font-size: 0.9rem;
                            font-weight: 500;
                        }
                        
                        .stats {
                            display: grid;
                            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                            gap: 2rem;
                            margin-bottom: 3rem;
                        }
                        
                        .stat-card {
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                            padding: 2rem;
                            border-radius: 15px;
                            text-align: center;
                        }
                        
                        .stat-number {
                            font-size: 2.5rem;
                            font-weight: 800;
                            margin-bottom: 0.5rem;
                        }
                        
                        .stat-label {
                            font-size: 1rem;
                            opacity: 0.9;
                        }
                        
                        .footer {
                            background: #f7fafc;
                            padding: 2rem 3rem;
                            text-align: center;
                            color: #718096;
                            border-top: 1px solid #e2e8f0;
                        }
                        
                        .no-projects { 
                            text-align: center;
                            color: #718096;
                            font-style: italic;
                            font-size: 1.2rem;
                            padding: 3rem;
                            background: #f7fafc;
                            border-radius: 15px;
                            border: 2px dashed #cbd5e0;
                        }
                        
                        @media print {
                            body { 
                                background: white !important;
                                font-size: 12pt;
                            }
                            .container {
                                box-shadow: none;
                                border-radius: 0;
                            }
                            .project { 
                                break-inside: avoid;
                                box-shadow: none;
                            }
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>🚀 Portfolio Professionnel</h1>
                            <p class="subtitle">Développeur Full-Stack & Créateur Digital</p>
                        </div>
                        
                        <div class="content">
                            <div class="stats">
                                <div class="stat-card">
                                    <div class="stat-number">${projects.length}</div>
                                    <div class="stat-label">Projets Réalisés</div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-number">${new Date().getFullYear() - 2020}+</div>
                                    <div class="stat-label">Années d'Expérience</div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-number">100%</div>
                                    <div class="stat-label">Satisfaction Client</div>
                                </div>
                            </div>
                            
                            <div class="section">
                                <h2 class="section-title">🎨 Mes Projets</h2>
                                ${projects.length === 0 ? 
                                    '<div class="no-projects">📝 Aucun projet disponible pour le moment</div>' :
                                    projects.map(project => `
                                        <div class="project">
                                            <h3 class="project-title">${this.escapeHtml(project.title)}</h3>
                                            <p class="project-description">${this.escapeHtml(project.description)}</p>
                                            <div class="project-meta">
                                                ${project.link ? `<a href="${project.link}" class="project-link">🔗 Voir le projet</a>` : '<span style="color: #a0aec0;">Projet privé</span>'}
                                                <span class="project-date">📅 ${new Date(project.createdAt).toLocaleDateString('fr-FR', { 
                                                    year: 'numeric', 
                                                    month: 'long', 
                                                    day: 'numeric' 
                                                })}</span>
                                            </div>
                                        </div>
                                    `).join('')
                                }
                            </div>
                        </div>
                        
                        <div class="footer">
                            <p>🌐 Portfolio généré le ${new Date().toLocaleDateString('fr-FR', { 
                                weekday: 'long',
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                            })} • Version Professionnelle</p>
                        </div>
                    </div>
                </body>
                </html>
            `;
            
            const blob = new Blob([htmlContent], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `portfolio_professionnel_${new Date().toISOString().split('T')[0]}.html`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Ouvrir aussi dans un nouvel onglet pour impression
            const printWindow = window.open();
            printWindow.document.write(htmlContent);
            printWindow.document.close();
            
            Logger.success('Professional portfolio exported');
        } catch (error) {
            Logger.error('Failed to export professional portfolio', { error: error.message });
            throw error;
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // LOGS
    saveLog(logData) {
        try {
            const logs = JSON.parse(localStorage.getItem(this.logsKey) || '[]');
            logs.push({
                ...logData,
                timestamp: new Date().toISOString()
            });
            
            // Garder seulement les 50 derniers logs
            if (logs.length > 50) {
                logs.splice(0, logs.length - 50);
            }
            
            localStorage.setItem(this.logsKey, JSON.stringify(logs));
        } catch (error) {
            console.error('Failed to save log:', error);
        }
    }
}

// Système de logging simple
class Logger {
    static log(level, message, data = null) {
        const logEntry = {
            level,
            message,
            data,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        console.log(`[${level}] ${message}`, data);
        
        if (window.db) {
            window.db.saveLog(logEntry);
        }
    }
    
    static info(message, data) {
        this.log('INFO', message, data);
    }
    
    static warn(message, data) {
        this.log('WARN', message, data);
    }
    
    static error(message, data) {
        this.log('ERROR', message, data);
    }
    
    static success(message, data) {
        this.log('SUCCESS', message, data);
    }
}

// Gestionnaire de fichiers
class FileManager {
    static fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }
    
    static async saveFile(file) {
        try {
            Logger.info('Converting file to base64', { fileName: file.name, size: file.size });
            
            if (file.size > 15 * 1024 * 1024) { // 15MB max
                throw new Error('Fichier trop volumineux. Maximum 15MB autorisé.');
            }
            
            const base64 = await this.fileToBase64(file);
            Logger.success('File converted successfully', { fileName: file.name });
            return base64;
        } catch (error) {
            Logger.error('Failed to process file', { error: error.message, fileName: file.name });
            throw error;
        }
    }
}

// Initialisation
window.addEventListener('DOMContentLoaded', () => {
    try {
        window.db = new SimpleDB();
        window.Logger = Logger;
        window.FileManager = FileManager;
        
        Logger.info('Simple database system initialized');
    } catch (error) {
        console.error('Failed to initialize database:', error);
    }
});

// Gestionnaire d'erreurs global
window.addEventListener('error', (event) => {
    Logger.error('JavaScript Error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
    });
});

window.addEventListener('unhandledrejection', (event) => {
    Logger.error('Unhandled Promise Rejection', {
        reason: event.reason
    });
});