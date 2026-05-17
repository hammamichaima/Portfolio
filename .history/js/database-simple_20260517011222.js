// Base de données simplifiée et robuste
class PortfolioDB {
    constructor() {
        this.projectsKey = 'portfolio_projects_simple';
        this.messagesKey = 'portfolio_messages_simple';
        this.init();
    }

    init() {
        try {
            // Initialiser si nécessaire
            if (!localStorage.getItem(this.projectsKey)) {
                localStorage.setItem(this.projectsKey, JSON.stringify([]));
                console.log('Base de données projets initialisée');
            }
            if (!localStorage.getItem(this.messagesKey)) {
                localStorage.setItem(this.messagesKey, JSON.stringify([]));
                console.log('Base de données messages initialisée');
            }
            console.log('Base de données prête');
        } catch (error) {
            console.error('Erreur initialisation DB:', error);
        }
    }

    sanitizeProjectForStorage(project) {
        const sanitized = { ...project };
        if (typeof sanitized.imageUrl === 'string' && sanitized.imageUrl.startsWith('data:')) {
            delete sanitized.imageUrl;
        }
        if (typeof sanitized.videoUrl === 'string' && sanitized.videoUrl.startsWith('data:')) {
            delete sanitized.videoUrl;
        }
        return sanitized;
    }

    stripMediaFromProjects(projects) {
        return projects.map((project) => {
            const sanitized = { ...project };
            if (typeof sanitized.imageUrl === 'string' && sanitized.imageUrl.startsWith('data:')) {
                delete sanitized.imageUrl;
            }
            if (typeof sanitized.videoUrl === 'string' && sanitized.videoUrl.startsWith('data:')) {
                delete sanitized.videoUrl;
            }
            return sanitized;
        });
    }

    isQuotaError(error) {
        return error && (error.code === 22 || error.code === 1014 || error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED');
    }

    // PROJETS
    saveProject(projectData) {
        try {
            console.log('Sauvegarde du projet:', projectData);
            
            const projects = this.getProjects();
            const project = {
                ...projectData,
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            const safeProject = this.sanitizeProjectForStorage(project);
            projects.push(safeProject);
            try {
                localStorage.setItem(this.projectsKey, JSON.stringify(projects));
            } catch (error) {
                if (this.isQuotaError(error)) {
                    console.warn('Quota exceeded while saving project, stripping large media fields and retrying');
                    const cleanedProjects = this.stripMediaFromProjects(projects);
                    localStorage.setItem(this.projectsKey, JSON.stringify(cleanedProjects));
                } else {
                    throw error;
                }
            }
            
            console.log('Projet sauvegardé avec succès:', project.id);
            return project.id;
        } catch (error) {
            console.error('Erreur sauvegarde projet:', error);
            throw new Error('Impossible de sauvegarder le projet: ' + error.message);
        }
    }

    getProjects() {
        try {
            const data = localStorage.getItem(this.projectsKey);
            const projects = data ? JSON.parse(data) : [];
            console.log('Projets récupérés:', projects.length);
            return projects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch (error) {
            console.error('Erreur lecture projets:', error);
            return [];
        }
    }

    updateProject(id, projectData) {
        try {
            console.log('Mise à jour du projet:', id, projectData);
            
            const projects = this.getProjects();
            const index = projects.findIndex(p => p.id === id);
            
            if (index === -1) {
                throw new Error('Projet non trouvé');
            }
            
            projects[index] = {
                ...projects[index],
                ...projectData,
                updatedAt: new Date().toISOString()
            };
            projects[index] = this.sanitizeProjectForStorage(projects[index]);
            try {
                localStorage.setItem(this.projectsKey, JSON.stringify(projects));
            } catch (error) {
                if (this.isQuotaError(error)) {
                    console.warn('Quota exceeded while updating project, stripping large media fields and retrying');
                    const cleanedProjects = this.stripMediaFromProjects(projects);
                    localStorage.setItem(this.projectsKey, JSON.stringify(cleanedProjects));
                } else {
                    throw error;
                }
            }
            console.log('Projet mis à jour avec succès');
            return true;
        } catch (error) {
            console.error('Erreur mise à jour projet:', error);
            throw error;
        }
    }

    deleteProject(id) {
        try {
            console.log('Suppression du projet:', id);
            
            const projects = this.getProjects();
            const filtered = projects.filter(p => p.id !== id);
            
            localStorage.setItem(this.projectsKey, JSON.stringify(filtered));
            console.log('Projet supprimé avec succès');
            return true;
        } catch (error) {
            console.error('Erreur suppression projet:', error);
            throw error;
        }
    }

    // MESSAGES
    saveMessage(messageData) {
        try {
            const messages = this.getMessages();
            const message = {
                ...messageData,
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                createdAt: new Date().toISOString()
            };
            
            messages.push(message);
            localStorage.setItem(this.messagesKey, JSON.stringify(messages));
            
            console.log('Message sauvegardé:', message.id);
            return message.id;
        } catch (error) {
            console.error('Erreur sauvegarde message:', error);
            throw error;
        }
    }

    getMessages() {
        try {
            const data = localStorage.getItem(this.messagesKey);
            const messages = data ? JSON.parse(data) : [];
            return messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch (error) {
            console.error('Erreur lecture messages:', error);
            return [];
        }
    }

    deleteMessage(id) {
        try {
            const messages = this.getMessages();
            const filtered = messages.filter(m => m.id !== id);
            
            localStorage.setItem(this.messagesKey, JSON.stringify(filtered));
            console.log('Message supprimé:', id);
            return true;
        } catch (error) {
            console.error('Erreur suppression message:', error);
            throw error;
        }
    }

    // EXPORT
    exportData() {
        try {
            const data = {
                projects: this.getProjects(),
                messages: this.getMessages(),
                exportDate: new Date().toISOString(),
                version: 'simple'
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
            
            console.log('Données exportées avec succès');
            return true;
        } catch (error) {
            console.error('Erreur export:', error);
            throw error;
        }
    }

    exportToProfessionalPDF() {
        try {
            const projects = this.getProjects();
            
            const htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>Portfolio Professionnel</title>
                    <style>
                        body { 
                            font-family: Arial, sans-serif; 
                            line-height: 1.6; 
                            color: #333; 
                            max-width: 800px; 
                            margin: 0 auto; 
                            padding: 20px;
                        }
                        .header { 
                            text-align: center; 
                            margin-bottom: 40px; 
                            padding: 30px; 
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                            border-radius: 10px;
                        }
                        .header h1 { 
                            font-size: 2.5em; 
                            margin-bottom: 10px; 
                        }
                        .project { 
                            margin-bottom: 30px; 
                            padding: 20px; 
                            border: 1px solid #ddd; 
                            border-radius: 10px; 
                            background: #f9f9f9;
                        }
                        .project-title { 
                            color: #667eea; 
                            font-size: 1.5em; 
                            margin-bottom: 10px; 
                        }
                        .project-meta {
                            color: #666;
                            font-size: 0.9em;
                            margin-top: 10px;
                        }
                        .no-projects { 
                            text-align: center; 
                            color: #666; 
                            font-style: italic; 
                        }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>🚀 Mon Portfolio</h1>
                        <p>Généré le ${new Date().toLocaleDateString('fr-FR')}</p>
                    </div>
                    
                    ${projects.length === 0 ? 
                        '<div class="no-projects">Aucun projet disponible</div>' :
                        projects.map(project => `
                            <div class="project">
                                <h2 class="project-title">${this.escapeHtml(project.title)}</h2>
                                <p><strong>Catégorie:</strong> ${project.category || 'Non spécifiée'}</p>
                                <p>${this.escapeHtml(project.description)}</p>
                                ${project.technologies ? `<p><strong>Technologies:</strong> ${this.escapeHtml(project.technologies)}</p>` : ''}
                                ${project.link ? `<p><strong>Lien:</strong> <a href="${project.link}">${project.link}</a></p>` : ''}
                                ${project.github ? `<p><strong>GitHub:</strong> <a href="${project.github}">${project.github}</a></p>` : ''}
                                <div class="project-meta">Créé le: ${new Date(project.createdAt).toLocaleDateString('fr-FR')}</div>
                            </div>
                        `).join('')
                    }
                </body>
                </html>
            `;
            
            const blob = new Blob([htmlContent], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `portfolio_${new Date().toISOString().split('T')[0]}.html`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            console.log('PDF exporté avec succès');
            return true;
        } catch (error) {
            console.error('Erreur export PDF:', error);
            throw error;
        }
    }

    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Logger simple
class SimpleLogger {
    static log(level, message, data = null) {
        console.log(`[${level}] ${message}`, data || '');
    }
    
    static info(message, data) { this.log('INFO', message, data); }
    static warn(message, data) { this.log('WARN', message, data); }
    static error(message, data) { this.log('ERROR', message, data); }
    static success(message, data) { this.log('SUCCESS', message, data); }
}

// Gestionnaire de fichiers simple avec IndexedDB
class SimpleFileManager {
    static async getDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('portfolio_files', 1);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains('files')) {
                    db.createObjectStore('files', { keyPath: 'id' });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
            request.onblocked = () => reject(new Error('IndexedDB bloqué')); 
        });
    }

    static async saveFile(file) {
        try {
            if (file.size > 20 * 1024 * 1024) {
                throw new Error('Fichier trop volumineux. Maximum 20MB autorisé.');
            }
            const db = await this.getDB();
            const tx = db.transaction('files', 'readwrite');
            const store = tx.objectStore('files');
            const key = `file_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
            const record = {
                id: key,
                name: file.name,
                type: file.type,
                blob: file
            };
            store.put(record);
            await new Promise((resolve, reject) => {
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error || new Error('Erreur transaction IndexedDB'));
                tx.onabort = () => reject(tx.error || new Error('Transaction IndexedDB abortée'));
            });
            return key;
        } catch (error) {
            console.error('Erreur sauvegarde fichier:', error);
            throw error;
        }
    }

    static async getFileUrl(key) {
        try {
            if (!key) return null;
            const db = await this.getDB();
            const tx = db.transaction('files', 'readonly');
            const store = tx.objectStore('files');
            const request = store.get(key);
            const record = await new Promise((resolve, reject) => {
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
            if (!record) {
                return null;
            }
            return URL.createObjectURL(record.blob);
        } catch (error) {
            console.error('Erreur lecture fichier:', error);
            return null;
        }
    }

    static async deleteFile(key) {
        try {
            if (!key) return;
            const db = await this.getDB();
            const tx = db.transaction('files', 'readwrite');
            const store = tx.objectStore('files');
            store.delete(key);
            await new Promise((resolve, reject) => {
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error || new Error('Erreur transaction IndexedDB'));
                tx.onabort = () => reject(tx.error || new Error('Transaction IndexedDB abortée'));
            });
        } catch (error) {
            console.error('Erreur suppression fichier:', error);
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('Initialisation de la base de données...');
        
        window.db = new PortfolioDB();
        window.Logger = SimpleLogger;
        window.FileManager = SimpleFileManager;
        
        console.log('Base de données initialisée avec succès');
        console.log('Projets existants:', window.db.getProjects().length);
        
    } catch (error) {
        console.error('Erreur initialisation:', error);
        alert('Erreur d\'initialisation de la base de données: ' + error.message);
    }
});

// Test localStorage
try {
    localStorage.setItem('test', 'ok');
    localStorage.removeItem('test');
    console.log('localStorage disponible');
} catch (error) {
    console.error('localStorage non disponible:', error);
    alert('Votre navigateur ne supporte pas localStorage. Veuillez activer les cookies.');
}