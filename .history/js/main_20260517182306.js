const realProjects = [
    {
        title: 'Othyra - Therapists & Clients Platform',
        subtitle: 'Web & Mobile — real-time chat',
        description: 'End-to-end platform connecting clients and therapists with real-time chat, JWT authentication, Stripe payments, Google/Apple integrations and WebRTC video conferencing.',
        tags: ['Spring Boot', 'Angular', 'Node.js', 'Ionic', 'MongoDB', 'WebRTC', 'Stripe', 'JWT'],
        role: 'Freelance | Sep 2025 - Dec 2025',
        imageUrl: 'assets/images/a57b6327b301259536a703fd81df10bc.png',
        demoUrl: 'https://www.loom.com/share/d0130c02e85849d98aabbcd2d0b7af73'
    },
    {
        title: 'Non-conformance Management',
        subtitle: 'Delivery quality tracking',
        description: 'Enterprise solution for tracking delivery non-conformances, analytics dashboards and real-time updates using SignalR to speed decision-making.',
        tags: ['ASP.NET Core', 'React', 'SignalR', 'SQL Server', 'Chart.js', 'JWT', 'Identity'],
        role: 'Sagemcom Tunisia | Jul 2025 - Aug 2025',
        imageUrl: 'assets/images/sagemcom-dashboard.svg'
    },
    {
        title: 'TruSight — E-learning Platform',
        subtitle: 'Cloud-native personalized learning',
        description: 'Adaptive learning platform powered by LLM integration for personalized learning paths, content management and analytics dashboards.',
        tags: ['React', 'Express', 'Firebase', 'Google Gemini', 'Vercel'],
        role: 'Apokryfon | Feb 2025 - Jul 2025',
        videoUrl: 'assets/videos/Osprey Demo.mp4',
        demoUrl: 'assets/videos/Osprey Demo.mp4'
    },
    {
        title: 'Delivery Tracking Dashboard',
        subtitle: 'Real-time logistics dashboard',
        description: 'Logistics dashboard with live visualizations, identity-based authentication and transport performance tracking. Includes interactive charts and alerting for anomalies.',
        tags: ['ASP.NET Core', 'React', 'MySQL', 'SignalR', 'Chart.js', 'JWT'],
        role: 'Sagemcom Tunisia | Feb 2024 - Jun 2024',
        imageUrl: 'assets/images/sagemcom-dashboard.svg',
        videoUrl: 'assets/videos/Vidéo1.mp4',
        demoUrl: 'assets/videos/Vidéo1.mp4'
    }
];

const academicProjects = [
    {
        title: 'Education Management System',
        subtitle: 'MEAN stack with LLM helpers',
        description: 'School management portal with scheduling, personalized communication and PDF exports.',
        tags: ['MongoDB', 'Express', 'Angular', 'Node.js', 'PDF export'],
        role: 'Apr 2025 - Jul 2025'
    },
    {
        title: 'JavaFX Desktop App',
        subtitle: 'Student management & calendar',
        description: 'Desktop Java application connected to MySQL for managing students, timetables and staff, focused on performance and clarity.',
        tags: ['Java', 'JavaFX', 'MySQL'],
        role: 'Jan 2025 - Mar 2025'
    },
    {
        title: 'HealthCare Management CRUD',
        subtitle: 'Symfony & PHP application',
        description: 'Medical management CRUD solution with Symfony, secure forms and data exploration for simplified patient follow-up.',
        tags: ['Symfony', 'PHP', 'MySQL'],
        role: 'Nov 2025 - Dec 2025'
    },
    {
        title: 'Portfolio Builder',
        subtitle: 'Full-stack builder',
        description: 'Portfolio creation tool with live preview, media upload, templates and PDF export to showcase work.',
        tags: ['React', 'Spring Boot', 'PostgreSQL', 'JWT'],
        role: 'Dec 2024 - Jan 2025',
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
        ? `<a class="btn btn-demo" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noreferrer">Voir la démo</a>`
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

        const recipient = 'hammamichaima2064@gmail.com';
        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

        saveContactMessage({ name, email, message, createdAt: new Date().toISOString() });
        form.reset();
        showNotification('Your email app should open to send your message.', 'success');
        window.location.href = mailtoUrl;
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
