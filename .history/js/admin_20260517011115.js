// Mot de passe admin
const ADMIN_PASSWORD = 'admin123';

let editingProjectId = null;

// Attendre que la base de données soit prête
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await waitForDB();
        Logger.info('Panneau admin chargé');
        initializeLogin();
    } catch (error) {
        Logger.error('Échec de l\'initialisation du panneau admin', { error: error.message });
        showError('Échec de l\'initialisation du panneau admin');
    }
});

// Attendre que la base de données soit prête
function waitForDB() {
    return new Promise((resolve) => {
        const checkDB = () => {
            console.log('Vérification DB:', {
                db: !!window.db,
                Logger: !!window.Logger,
                FileManager: !!window.FileManager
            });
            
            if (window.db && window.Logger && window.FileManager) {
                console.log('Toutes les dépendances sont chargées');
                resolve();
            } else {
                setTimeout(checkDB, 100);
            }
        };
        checkDB();
    });
}

// Fonctionnalité de connexion
function initializeLogin() {
    try {
        const loginForm = document.getElementById('login-form');
        const loginScreen = document.getElementById('login-screen');
        const adminPanel = document.getElementById('admin-panel');

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            try {
                const password = document.getElementById('admin-password').value;
                
                if (password === ADMIN_PASSWORD) {
                    loginScreen.style.display = 'none';
                    adminPanel.style.display = 'block';
                    
                    Logger.info('Connexion admin réussie');
                    await loadAdminData();
                } else {
                    Logger.warn('Tentative de connexion admin échouée');
                    showError('Mot de passe incorrect !');
                }
            } catch (error) {
                Logger.error('Erreur de connexion', { error: error.message });
                showError('Échec de la connexion. Veuillez réessayer.');
            }
        });

        // Fonctionnalité de déconnexion
        document.getElementById('logout-btn').addEventListener('click', () => {
            try {
                loginScreen.style.display = 'block';
                adminPanel.style.display = 'none';
                document.getElementById('admin-password').value = '';
                
                Logger.info('Déconnexion admin');
            } catch (error) {
                Logger.error('Erreur de déconnexion', { error: error.message });
            }
        });
        
        Logger.info('Système de connexion initialisé');
    } catch (error) {
        Logger.error('Échec de l\'initialisation de la connexion', { error: error.message });
    }
}

// Gestion des projets
function initializeProjectManagement() {
    try {
        const addProjectBtn = document.getElementById('add-project-btn');
        const projectModal = document.getElementById('project-modal');
        const closeModal = document.querySelector('.close');
        const projectForm = document.getElementById('project-form');

        // Contrôles de la modal
        addProjectBtn.addEventListener('click', () => {
            try {
                editingProjectId = null;
                document.getElementById('modal-title').textContent = '➕ Ajouter un Projet';
                projectForm.reset();
                document.getElementById('current-image').innerHTML = '';
                document.getElementById('current-video').innerHTML = '';
                projectModal.style.display = 'block';
                
                Logger.info('Modal d\'ajout de projet ouverte');
            } catch (error) {
                Logger.error('Échec de l\'ouverture de la modal d\'ajout de projet', { error: error.message });
            }
        });

        closeModal.addEventListener('click', () => {
            projectModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                projectModal.style.display = 'none';
            }
        });

        // Soumission du formulaire de projet
        projectForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleProjectSubmission();
        });

        setupToolbarActions();
        initializeSearchAndFilters();
        
        Logger.info('Gestion des projets initialisée');
    } catch (error) {
        Logger.error('Échec de l\'initialisation de la gestion des projets', { error: error.message });
    }
}

// Gérer la soumission du formulaire de projet
async function handleProjectSubmission() {
    const submitBtn = document.querySelector('#project-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    try {
        console.log('Début de la soumission du projet');
        
        submitBtn.textContent = '💾 Sauvegarde...';
        submitBtn.disabled = true;
        
        const title = document.getElementById('project-title').value.trim();
        const description = document.getElementById('project-description').value.trim();
        const category = document.getElementById('project-category').value;
        const technologies = document.getElementById('project-technologies').value.trim();
        const link = document.getElementById('project-link').value.trim();
        const github = document.getElementById('project-github').value.trim();
        const imageFile = document.getElementById('project-image').files[0];
        const videoFile = document.getElementById('project-video').files[0];
        
        console.log('Données du formulaire:', { title, description, category, technologies, link, github, imageFile, videoFile });
        
        // Validation
        if (!title || !description) {
            throw new Error('Le titre et la description sont obligatoires');
        }
        
        const currentProject = editingProjectId ? window.db.getProjects().find((p) => p.id === editingProjectId) : null;
        const projectData = {
            title: escapeHtml(title),
            description: escapeHtml(description),
            category: category || 'other',
            technologies: technologies ? escapeHtml(technologies) : null,
            link: link || null,
            github: github || null,
            imageKey: currentProject?.imageKey || null,
            videoKey: currentProject?.videoKey || null
        };
        
        if (imageFile) {
            projectData.imageKey = await FileManager.saveFile(imageFile);
            if (currentProject?.imageKey && currentProject.imageKey !== projectData.imageKey) {
                await FileManager.deleteFile(currentProject.imageKey);
            }
        }
        
        if (videoFile) {
            projectData.videoKey = await FileManager.saveFile(videoFile);
            if (currentProject?.videoKey && currentProject.videoKey !== projectData.videoKey) {
                await FileManager.deleteFile(currentProject.videoKey);
            }
        }
        
        console.log('Données du projet à sauvegarder:', projectData);
        
        if (!window.db) {
            throw new Error('Base de données non disponible');
        }
        
        if (editingProjectId) {
            console.log('Mise à jour du projet:', editingProjectId);
            await window.db.updateProject(editingProjectId, projectData);
            showSuccess('✅ Projet mis à jour avec succès !');
        } else {
            console.log('Ajout d\'un nouveau projet');
            const projectId = await window.db.saveProject(projectData);
            console.log('Projet sauvegardé avec l\'ID:', projectId);
            showSuccess('✅ Projet ajouté avec succès !');
        }
        
        document.getElementById('project-modal').style.display = 'none';
        document.getElementById('project-form').reset();
        document.getElementById('current-image').innerHTML = '';
        document.getElementById('current-video').innerHTML = '';
        await displayAdminProjects();
        updateAdminStats();
    } catch (error) {
        console.error('Échec de la sauvegarde:', error);
        Logger.error('Échec de la sauvegarde du projet', { error: error.message });
        showError(error.message || 'Échec de la sauvegarde du projet. Veuillez réessayer.');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.category = project.category || 'other';

    const mediaWrapper = document.createElement('div');
    mediaWrapper.className = 'project-media';

    const imageContainer = document.createElement('div');
    const videoContainer = document.createElement('div');

    if (project.imageKey) {
        const img = document.createElement('img');
        img.alt = project.title;
        img.className = 'project-image';
        img.onload = () => URL.revokeObjectURL(img.src);
        img.onerror = () => handleImageError(img);
        mediaWrapper.appendChild(img);
        FileManager.getFileUrl(project.imageKey).then((url) => {
            if (url) img.src = url;
        }).catch(() => handleImageError(img));
    } else if (project.imageUrl) {
        const img = document.createElement('img');
        img.alt = project.title;
        img.className = 'project-image';
        img.src = project.imageUrl;
        img.onerror = () => handleImageError(img);
        mediaWrapper.appendChild(img);
    }

    if (project.videoKey) {
        const video = document.createElement('video');
        video.className = 'project-video';
        video.controls = true;
        video.onloadeddata = () => URL.revokeObjectURL(video.src);
        video.onerror = () => handleVideoError(video);
        mediaWrapper.appendChild(video);
        FileManager.getFileUrl(project.videoKey).then((url) => {
            if (url) video.src = url;
        }).catch(() => handleVideoError(video));
    } else if (project.videoUrl) {
        const video = document.createElement('video');
        video.className = 'project-video';
        video.controls = true;
        video.src = project.videoUrl;
        video.onerror = () => handleVideoError(video);
        mediaWrapper.appendChild(video);
    }

    const content = document.createElement('div');
    content.className = 'project-content';

    const header = document.createElement('div');
    header.className = 'project-header';
    header.innerHTML = `
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <span class="project-category">${getCategoryLabel(project.category)}</span>
    `;

    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description;

    const links = document.createElement('div');
    links.className = 'project-links';
    if (project.link) {
        const a = document.createElement('a');
        a.href = project.link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'project-link';
        a.textContent = '🔗 Voir le projet';
        links.appendChild(a);
    }
    if (project.github) {
        const a = document.createElement('a');
        a.href = project.github;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'project-link github-link';
        a.textContent = '🐈 GitHub';
        links.appendChild(a);
    }

    const meta = document.createElement('div');
    meta.className = 'project-meta';
    meta.innerHTML = `<span class="project-date">📅 ${new Date(project.createdAt).toLocaleDateString('fr-FR')}</span>`;

    const actions = document.createElement('div');
    actions.className = 'project-actions';
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = '✏️ Modifier';
    editBtn.addEventListener('click', () => editProject(project.id));
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '🗑️ Supprimer';
    deleteBtn.addEventListener('click', () => deleteProject(project.id));
    actions.append(editBtn, deleteBtn);

    content.append(header, description);
    if (project.technologies) {
        const tech = document.createElement('div');
        tech.className = 'project-tech';
        tech.textContent = `⚙️ ${project.technologies}`;
        content.appendChild(tech);
    }
    content.appendChild(links);
    content.appendChild(meta);

    card.appendChild(mediaWrapper);
    card.appendChild(content);
    card.appendChild(actions);

    return card;
}

// Afficher les projets dans le panneau admin
async function displayAdminProjects() {
    try {
        Logger.info('Chargement des projets admin');
        
        const projectsGrid = document.getElementById('admin-projects-grid');
        projectsGrid.innerHTML = '<div class="loading">🔄 Chargement des projets...</div>';
        
        const projects = window.db.getProjects();
        
        if (projects.length === 0) {
            projectsGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">📝 Aucun projet pour le moment. Ajoutez votre premier projet !</p>';
            return;
        }
        
        projectsGrid.innerHTML = projects.map(project => `
            <div class="project-card" data-category="${project.category || 'other'}">
                ${project.imageUrl ? `<img src="${project.imageUrl}" alt="${project.title}" class="project-image" onerror="handleImageError(this)">` : ''}
                ${project.videoUrl ? `<video src="${project.videoUrl}" controls class="project-video" onerror="handleVideoError(this)"></video>` : ''}
                
                <div class="project-content">
                    <div class="project-header">
                        <h3 class="project-title">${escapeHtml(project.title)}</h3>
                        <span class="project-category">${getCategoryLabel(project.category)}</span>
                    </div>
                    
                    <p class="project-description">${escapeHtml(project.description)}</p>
                    
                    ${project.technologies ? `<div class="project-tech">⚙️ ${escapeHtml(project.technologies)}</div>` : ''}
                    
                    <div class="project-links">
                        ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">🔗 Voir le projet</a>` : ''}
                        ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link github-link">🐈 GitHub</a>` : ''}
                    </div>
                    
                    <div class="project-meta">
                        <span class="project-date">📅 ${new Date(project.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                </div>
                
                <div class="project-actions">
                    <button class="edit-btn" onclick="editProject('${project.id}')">✏️ Modifier</button>
                    <button class="delete-btn" onclick="deleteProject('${project.id}')">🗑️ Supprimer</button>
                </div>
            </div>
        `).join('');
        
        Logger.info('Projets admin affichés', { count: projects.length });
    } catch (error) {
        Logger.error('Échec de l\'affichage des projets admin', { error: error.message });
        document.getElementById('admin-projects-grid').innerHTML = '<p style="color: var(--danger);">❌ Échec du chargement des projets. Veuillez actualiser la page.</p>';
    }
}

// Modifier un projet
async function editProject(id) {
    try {
        Logger.info('Modification du projet', { id });
        
        const projects = window.db.getProjects();
        const project = projects.find(p => p.id === id);
        
        if (project) {
            editingProjectId = id;
            document.getElementById('modal-title').textContent = '✏️ Modifier le projet';
            document.getElementById('project-title').value = project.title;
            document.getElementById('project-description').value = project.description;
            document.getElementById('project-category').value = project.category || 'other';
            document.getElementById('project-technologies').value = project.technologies || '';
            document.getElementById('project-link').value = project.link || '';
            document.getElementById('project-github').value = project.github || '';
            document.getElementById('project-image-url').value = project.imageUrl || '';
            document.getElementById('project-video-url').value = project.videoUrl || '';
            
            // Afficher les médias actuels
            document.getElementById('current-image').innerHTML = project.imageUrl ? 
                `<img src="${project.imageUrl}" style="width: 120px; height: 80px; object-fit: cover; margin-top: 0.5rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);">` : '';
            document.getElementById('current-video').innerHTML = project.videoUrl ? 
                `<video src="${project.videoUrl}" style="width: 120px; height: 80px; object-fit: cover; margin-top: 0.5rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);"></video>` : '';
            document.getElementById('project-modal').style.display = 'block';
        }
    } catch (error) {
        Logger.error('Échec de la modification du projet', { error: error.message, id });
        showError('Échec du chargement du projet pour modification');
    }
}

// Supprimer un projet
async function deleteProject(id) {
    try {
        if (confirm('🗑️ Êtes-vous sûr de vouloir supprimer ce projet ?')) {
            Logger.info('Suppression du projet', { id });
            
            await window.db.deleteProject(id);
            showSuccess('✅ Projet supprimé avec succès !');
            await displayAdminProjects();
            updateAdminStats();
        }
    } catch (error) {
        Logger.error('Échec de la suppression du projet', { error: error.message, id });
        showError('Échec de la suppression du projet. Veuillez réessayer.');
    }
}

// Afficher les messages de contact
async function displayMessages() {
    try {
        Logger.info('Chargement des messages de contact');
        
        const messagesList = document.getElementById('messages-list');
        messagesList.innerHTML = '<div class="loading">📧 Chargement des messages...</div>';
        
        const messages = window.db.getMessages();
        
        if (messages.length === 0) {
            messagesList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); font-size: 1.2rem;">📭 Aucun message pour le moment.</p>';
            return;
        }
        
        messagesList.innerHTML = messages.map(message => `
            <div class="message-card">
                <h4>👤 ${escapeHtml(message.name)}</h4>
                <p><strong>📧 Email :</strong> ${escapeHtml(message.email)}</p>
                <p><strong>💬 Message :</strong> ${escapeHtml(message.message)}</p>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 1rem;"><strong>📅 Reçu le :</strong> ${new Date(message.createdAt).toLocaleString('fr-FR')}</p>
                <button class="delete-btn" onclick="deleteMessage('${message.id}')" style="margin-top: 1rem;">🗑️ Supprimer</button>
            </div>
        `).join('');
        
        Logger.info('Messages affichés', { count: messages.length });
    } catch (error) {
        Logger.error('Échec de l\'affichage des messages', { error: error.message });
        document.getElementById('messages-list').innerHTML = '<p style="color: var(--danger);">❌ Échec du chargement des messages. Veuillez actualiser la page.</p>';
    }
}

// Supprimer un message
async function deleteMessage(id) {
    try {
        if (confirm('🗑️ Supprimer ce message ?')) {
            Logger.info('Suppression du message', { id });
            
            await window.db.deleteMessage(id);
            showSuccess('✅ Message supprimé avec succès !');
            await displayMessages();
            updateAdminStats();
        }
    } catch (error) {
        Logger.error('Échec de la suppression du message', { error: error.message, id });
        showError('Échec de la suppression du message. Veuillez réessayer.');
    }
}

// Charger les données admin
async function loadAdminData() {
    try {
        Logger.info('Chargement des données admin');
        
        initializeProjectManagement();
        await Promise.all([
            displayAdminProjects(),
            displayMessages()
        ]);
        updateAdminStats();
        
        Logger.info('Données admin chargées avec succès');
    } catch (error) {
        Logger.error('Échec du chargement des données admin', { error: error.message });
        showError('Échec du chargement des données admin. Veuillez actualiser la page.');
    }
}

// Initialiser la recherche et les filtres
function initializeSearchAndFilters() {
    const searchInput = document.getElementById('search-projects');
    const categoryFilter = document.getElementById('filter-category');
    
    if (searchInput && categoryFilter) {
        searchInput.addEventListener('input', filterProjects);
        categoryFilter.addEventListener('change', filterProjects);
    }
}

function updateAdminStats() {
    const projectCount = window.db ? window.db.getProjects().length : 0;
    const messageCount = window.db ? window.db.getMessages().length : 0;

    const projectCountEl = document.getElementById('admin-project-count');
    const messageCountEl = document.getElementById('admin-message-count');

    if (projectCountEl) projectCountEl.textContent = projectCount;
    if (messageCountEl) messageCountEl.textContent = messageCount;
}

// Filtrer les projets
function filterProjects() {
    const searchTerm = document.getElementById('search-projects').value.toLowerCase();
    const selectedCategory = document.getElementById('filter-category').value;
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const title = card.querySelector('.project-title').textContent.toLowerCase();
        const description = card.querySelector('.project-description').textContent.toLowerCase();
        const category = card.dataset.category;
        
        const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
        
        if (matchesSearch && matchesCategory) {
            card.style.display = 'flex';
            card.style.animation = 'slideInGlass 0.4s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

function setupToolbarActions() {
    const previewBtn = document.getElementById('preview-btn');
    const exportDataBtn = document.getElementById('export-data-btn');
    const exportPdfBtn = document.getElementById('export-pdf-btn');

    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            window.open('index.html', '_blank');
        });
    }

    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', async () => {
            try {
                await window.db.exportData();
                showSuccess('Données exportées avec succès !');
            } catch (error) {
                Logger.error('Échec de l\'exportation', { error: error.message });
                showError('Échec de l\'exportation des données');
            }
        });
    }

    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', async () => {
            try {
                if (window.pdfExporter) {
                    await window.pdfExporter.generateProfessionalPDF();
                } else {
                    await window.db.exportToProfessionalPDF();
                }
                showSuccess('PDF généré avec succès !');
            } catch (error) {
                Logger.error('Échec du PDF', { error: error.message });
                showError('Échec de l\'export PDF');
            }
        });
    }
}

// Fonctions utilitaires
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getCategoryLabel(category) {
    const labels = {
        'web': '🌐 Web',
        'mobile': '📱 Mobile',
        'desktop': '🖥️ Desktop',
        'api': '⚙️ API',
        'design': '🎨 Design',
        'other': '📁 Autre'
    };
    return labels[category] || labels.other;
}

function handleImageError(img) {
    Logger.warn('Échec du chargement de l\'image dans l\'admin', { src: img.src });
    img.style.display = 'none';
}

function handleVideoError(video) {
    Logger.warn('Échec du chargement de la vidéo dans l\'admin', { src: video.src });
    video.style.display = 'none';
}

// Fonctions d'interface utilisateur
function showSuccess(message) {
    showNotification(message, 'success');
}

function showError(message) {
    showNotification(message, 'error');
}

function showNotification(message, type) {
    // Supprimer les notifications existantes
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}