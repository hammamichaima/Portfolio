const realProjects = [
    {
        title: 'Plateforme Thérapeutes & Clients',
        subtitle: 'Web + Mobile avec chat temps réel',
        description: 'Plateforme complète pour connecter clients et thérapeutes : chat WebSocket, authentification JWT, chatbot IA, paiements Stripe, Google/Apple APIs, vidéo WebRTC et plusieurs rôles.',
        tags: ['Spring Boot', 'Angular', 'Node.js', 'Ionic', 'MongoDB'],
        role: 'Freelance | Sep 2025 - Dec 2025'
    },
    {
        title: 'Gestion des non-conformités',
        subtitle: 'Application de suivi livraison',
        description: 'Application de suivi des non-conformités de livraison avec React, Chart.js et mises à jour en temps réel via SignalR.',
        tags: ['ASP.NET Core', 'React', 'SignalR', 'SQL Server'],
        role: 'Sagemcom Tunisia | Jul 2025 - Aug 2025'
    },
    {
        title: 'TruSight - Plateforme e-learning',
        subtitle: 'Solution cloud personnalisée',
        description: 'Plateforme d’apprentissage avec Google Gemini LLM, authentification et gestion realtime de données pour un parcours apprenant personnalisé.',
        tags: ['React', 'Express', 'Firebase', 'Vercel'],
        role: 'Apokryfon | Feb 2025 - Jul 2025'
    },
    {
        title: 'Dashboard de suivi des livraisons',
        subtitle: 'Tableau de bord temps réel',
        description: 'Tableau dynamique de gestion des livraisons avec SignalR, JWT, Identity Framework et visualisations React/Chart.js.',
        tags: ['ASP.NET Core', 'React', 'MySQL', 'SignalR'],
        role: 'Sagemcom Tunisia | Feb 2024 - Jun 2024'
    }
];

const academicProjects = [
    {
        title: 'Education Management System',
        subtitle: 'MEAN stack avec IA Gemini',
        description: 'Système de gestion scolaire avec planning, communication personnalisée et export PDF.',
        tags: ['MongoDB', 'Express', 'Angular', 'Node.js'],
        role: 'Avr 2025 - Jul 2025'
    },
    {
        title: 'Application desktop JavaFX',
        subtitle: 'Gestion étudiant & calendrier',
        description: 'Application desktop Java avec MySQL pour la gestion des étudiants, cours et staff, accompagnée d’une interface claire et performante.',
        tags: ['Java', 'JavaFX', 'MySQL'],
        role: 'Jan 2025 - Mar 2025'
    },
    {
        title: 'HealthCare Management CRUD',
        subtitle: 'Application Symfony & PHP',
        description: 'Application de gestion de santé CRUD avec Twig, XAMPP et une architecture Symfony propre.',
        tags: ['Symfony', 'PHP', 'MySQL'],
        role: 'Nov 2025 - Dec 2025'
    },
    {
        title: 'Portfolio Builder',
        subtitle: 'Application full-stack',
        description: 'Outil de création de portfolios avec aperçu en temps réel, upload média et export PDF.',
        tags: ['React', 'Spring Boot', 'PostgreSQL', 'JWT'],
        role: 'Dec 2024 - Jan 2025'
    }
];

window.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeContactForm();
    renderProjects();
    renderAcademicProjects();
});

function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '🌙' : '☀️';

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', nextTheme);
        themeToggle.textContent = nextTheme === 'dark' ? '🌙' : '☀️';
        localStorage.setItem('theme', nextTheme);
    });
}

function renderProjects() {
    const container = document.getElementById('projects-grid');
    container.innerHTML = realProjects.map(project => createProjectCard(project)).join('');
}

function renderAcademicProjects() {
    const container = document.getElementById('academic-grid');
    container.innerHTML = academicProjects.map(project => createProjectCard(project)).join('');
}

function createProjectCard(project) {
    const tagList = project.tags
        .map(tag => `<span class="project-chip">${escapeHtml(tag)}</span>`)
        .join('');

    return `
        <article class="project-card">
            <div class="project-preview">
                <div class="preview-tag">${escapeHtml(project.subtitle)}</div>
            </div>
            <div class="project-content">
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                <div class="project-meta">
                    <span class="project-chip">${escapeHtml(project.role)}</span>
                </div>
                <div class="project-meta">${tagList}</div>
            </div>
        </article>
    `;
}

function initializeContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showNotification('Veuillez compléter tous les champs.', 'error');
            return;
        }
        if (!isValidEmail(email)) {
            showNotification('Veuillez saisir une adresse email valide.', 'error');
            return;
        }

        saveContactMessage({ name, email, message, createdAt: new Date().toISOString() });
        form.reset();
        showNotification('Message envoyé avec succès.', 'success');
    });
}

function saveContactMessage(data) {
    const storageKey = 'portfolio_contact_messages_v1';
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
    existing.unshift(data);
    localStorage.setItem(storageKey, JSON.stringify(existing));
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showNotification(message, type = 'success') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4500);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
