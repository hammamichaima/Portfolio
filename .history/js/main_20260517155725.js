const realProjects = [
    {
        title: 'Othyra - Plateforme Thérapeutes & Clients',
        subtitle: 'Web + Mobile avec chat temps réel',
        description: 'Plateforme complète reliant clients et thérapeutes : chat WebSocket, authentification JWT, paiements Stripe, intégration Google/Apple et visioconférence WebRTC en direct.',
        tags: ['Spring Boot', 'Angular', 'Node.js', 'Ionic', 'MongoDB'],
        role: 'Freelance | Sep 2025 - Dec 2025',
        imageUrl: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=900&q=80',
        videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        demoUrl: 'https://www.loom.com/share/d0130c02e85849d98aabbcd2d0b7af73'
    },
    {
        title: 'Gestion des non-conformités',
        subtitle: 'Application de suivi livraison',
        description: 'Solution métier pour Sagemcom : suivi des anomalies, tableaux de bord analytiques et flux de données temps réel avec SignalR pour accélérer la prise de décision.',
        tags: ['ASP.NET Core', 'React', 'SignalR', 'SQL Server'],
        role: 'Sagemcom Tunisia | Jul 2025 - Aug 2025',
        imageUrl: 'assets/images/sagemcom-preview.jpg',
        videoUrl: 'assets/videos/Vidéo1.mp4',
        demoUrl: 'assets/videos/Vidéo1.mp4'
    },
    {
        title: 'TruSight - Plateforme e-learning',
        subtitle: 'Solution cloud personnalisée',
        description: 'Expérience d’apprentissage augmentée avec Google Gemini LLM, gestion de contenus et tableaux de bord adaptatifs pour un parcours élève plus fluide.',
        tags: ['React', 'Express', 'Firebase', 'Google Gemini'],
        role: 'Apokryfon | Feb 2025 - Jul 2025',
        imageUrl: 'assets/images/osprey-preview.jpg',
        videoUrl: 'assets/videos/Osprey Demo.mp4',
        demoUrl: 'assets/videos/Osprey Demo.mp4'
    },
    {
        title: 'Dashboard de suivi des livraisons',
        subtitle: 'Tableau de bord temps réel',
        description: 'Tableau de pilotage logistique avec visualisations React, authentification JWT/Identity et suivi en direct des transports et performances.',
        tags: ['ASP.NET Core', 'React', 'MySQL', 'SignalR'],
        role: 'Sagemcom Tunisia | Feb 2024 - Jun 2024',
        imageUrl: 'https://images.unsplash.com/photo-1519452575417-564db5d22f28?auto=format&fit=crop&w=900&q=80'
    }
];

const academicProjects = [
    {
        title: 'Education Management System',
        subtitle: 'MEAN stack avec IA Gemini',
        description: 'Portail scolaire complet : gestion des cours, planning, notifications et assistants IA pour optimiser les parcours étudiants.',
        tags: ['MongoDB', 'Express', 'Angular', 'Node.js'],
        role: 'Avr 2025 - Jul 2025',
        imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Application desktop JavaFX',
        subtitle: 'Gestion étudiant & calendrier',
        description: 'Application desktop Java connectée à MySQL pour gérer étudiants, emploi du temps et communications pédagogiques dans une interface intuitive.',
        tags: ['Java', 'JavaFX', 'MySQL'],
        role: 'Jan 2025 - Mar 2025',
        imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'HealthCare Management CRUD',
        subtitle: 'Application Symfony & PHP',
        description: 'Solution de gestion médicale CRUD avec Symfony, formulaires sécurisés et exploration de données pour un suivi patient simplifié.',
        tags: ['Symfony', 'PHP', 'MySQL'],
        role: 'Nov 2025 - Dec 2025',
        imageUrl: 'https://images.unsplash.com/photo-1581090462159-c9535f3c3f13?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Portfolio Builder',
        subtitle: 'Application full-stack',
        description: 'Outil de création de portfolio avec aperçu temps réel, upload média, templates et export PDF pour valoriser les réalisations.',
        tags: ['React', 'Spring Boot', 'PostgreSQL', 'JWT'],
        role: 'Dec 2024 - Jan 2025',
        imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
        demoUrl: 'https://example.com/demo-portfolio-builder'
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
    attachVideoFallbackListeners();
}

function renderAcademicProjects() {
    const container = document.getElementById('academic-grid');
    container.innerHTML = academicProjects.map(project => createProjectCard(project)).join('');
    attachVideoFallbackListeners();
}

function createProjectCard(project) {
    const tagList = project.tags
        .map(tag => `<span class="project-chip">${escapeHtml(tag)}</span>`)
        .join('');

    const mediaHtml = project.videoUrl
        ? `<video class="project-media" controls preload="metadata" poster="${escapeHtml(project.imageUrl || '')}">
                <source src="${escapeHtml(project.videoUrl)}" type="video/mp4">
                Votre navigateur ne prend pas en charge la lecture vidéo.
           </video>
           ${project.imageUrl ? `<img class="project-media preview-fallback hidden" src="${escapeHtml(project.imageUrl)}" alt="Aperçu du projet ${escapeHtml(project.title)}" loading="lazy">` : ''}
           <div class="video-error-text hidden">Vidéo non lisible. Utilisez le bouton démo ou remplacez le fichier par un MP4 compatible.</div>`
        : project.imageUrl
            ? `<img class="project-media" src="${escapeHtml(project.imageUrl)}" alt="Aperçu du projet ${escapeHtml(project.title)}" loading="lazy">`
            : `<div class="project-preview">
                    <div class="preview-placeholder">
                        <span>💡</span>
                        <div>Travail conceptuel</div>
                    </div>
               </div>`;

    const demoButton = project.demoUrl
        ? `<a class="btn btn-secondary" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noreferrer">Voir la démo</a>`
        : '';

    return `
        <article class="project-card">
            <div class="project-preview">
                ${mediaHtml}
                <div class="preview-tag">${escapeHtml(project.subtitle)}</div>
            </div>
            <div class="project-content">
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                <div class="project-meta">
                    <span class="project-chip">${escapeHtml(project.role)}</span>
                </div>
                <div class="project-meta">${tagList}</div>
                <div class="project-actions">${demoButton}</div>
            </div>
        </article>
    `;
}

function attachVideoFallbackListeners() {
    document.querySelectorAll('.project-preview video').forEach(video => {
        const fallbackImage = video.parentElement.querySelector('.preview-fallback');
        const errorText = video.parentElement.querySelector('.video-error-text');
        const showFallback = () => {
            video.style.display = 'none';
            if (fallbackImage) fallbackImage.classList.remove('hidden');
            if (errorText) errorText.classList.remove('hidden');
        };

        video.addEventListener('error', showFallback);
        const source = video.querySelector('source');
        if (source) source.addEventListener('error', showFallback);
    });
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
