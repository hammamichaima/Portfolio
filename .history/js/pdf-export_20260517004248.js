// Système d'export PDF professionnel
class ProfessionalPDFExporter {
    constructor() {
        this.loadJsPDF();
    }

    async loadJsPDF() {
        if (!window.jsPDF) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
            document.head.appendChild(script);
            
            return new Promise((resolve) => {
                script.onload = () => {
                    this.jsPDF = window.jspdf.jsPDF;
                    resolve();
                };
            });
        } else {
            this.jsPDF = window.jspdf.jsPDF;
        }
    }

    async generateProfessionalPDF() {
        try {
            await this.loadJsPDF();
            
            const projects = window.db.getProjects();
            const doc = new this.jsPDF();
            
            // Configuration
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;
            let yPosition = margin;
            
            // Couleurs
            const primaryColor = [102, 126, 234];
            const secondaryColor = [118, 75, 162];
            const textColor = [26, 32, 44];
            const lightGray = [113, 128, 150];
            
            // En-tête avec gradient simulé
            doc.setFillColor(...primaryColor);
            doc.rect(0, 0, pageWidth, 60, 'F');
            
            doc.setFillColor(...secondaryColor);
            doc.rect(0, 0, pageWidth, 30, 'F');
            
            // Titre principal
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(28);
            doc.setFont('helvetica', 'bold');
            doc.text('🚀 Portfolio Professionnel', pageWidth / 2, 25, { align: 'center' });
            
            doc.setFontSize(14);
            doc.setFont('helvetica', 'normal');
            doc.text('Développeur Full-Stack & Créateur Digital', pageWidth / 2, 40, { align: 'center' });
            
            yPosition = 80;
            
            // Statistiques
            doc.setTextColor(...textColor);
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('📊 Statistiques', margin, yPosition);
            yPosition += 15;
            
            const stats = [
                { label: 'Projets Réalisés', value: projects.length },
                { label: 'Années d\'Expérience', value: `${new Date().getFullYear() - 2020}+` },
                { label: 'Technologies Maîtrisées', value: '15+' },
                { label: 'Satisfaction Client', value: '100%' }
            ];
            
            // Grille de statistiques
            const statWidth = (pageWidth - 2 * margin) / 2;
            const statHeight = 25;
            
            stats.forEach((stat, index) => {
                const x = margin + (index % 2) * statWidth;
                const y = yPosition + Math.floor(index / 2) * (statHeight + 10);
                
                // Fond coloré
                doc.setFillColor(248, 250, 252);
                doc.rect(x, y, statWidth - 5, statHeight, 'F');
                
                // Bordure
                doc.setDrawColor(...primaryColor);
                doc.setLineWidth(0.5);
                doc.rect(x, y, statWidth - 5, statHeight);
                
                // Texte
                doc.setTextColor(...primaryColor);
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text(stat.value.toString(), x + 10, y + 10);
                
                doc.setTextColor(...textColor);
                doc.setFontSize(10);
                doc.setFont('helvetica', 'normal');
                doc.text(stat.label, x + 10, y + 20);
            });
            
            yPosition += 70;
            
            // Section Projets
            if (yPosition > pageHeight - 50) {
                doc.addPage();
                yPosition = margin;
            }
            
            doc.setTextColor(...primaryColor);
            doc.setFontSize(18);
            doc.setFont('helvetica', 'bold');
            doc.text('🎨 Mes Projets', margin, yPosition);
            yPosition += 20;
            
            if (projects.length === 0) {
                doc.setTextColor(...lightGray);
                doc.setFontSize(12);
                doc.setFont('helvetica', 'italic');
                doc.text('Aucun projet disponible pour le moment', margin, yPosition);
            } else {
                projects.forEach((project, index) => {
                    // Vérifier si on a assez de place
                    if (yPosition > pageHeight - 80) {
                        doc.addPage();
                        yPosition = margin;
                    }
                    
                    // Fond du projet
                    doc.setFillColor(249, 250, 251);
                    doc.rect(margin, yPosition - 5, pageWidth - 2 * margin, 60, 'F');
                    
                    // Bordure gauche colorée
                    doc.setFillColor(...primaryColor);
                    doc.rect(margin, yPosition - 5, 3, 60, 'F');
                    
                    // Titre du projet
                    doc.setTextColor(...textColor);
                    doc.setFontSize(14);
                    doc.setFont('helvetica', 'bold');
                    doc.text(project.title, margin + 10, yPosition + 10);
                    
                    // Catégorie
                    if (project.category) {
                        const categoryLabel = this.getCategoryLabel(project.category);
                        doc.setTextColor(...secondaryColor);
                        doc.setFontSize(10);
                        doc.setFont('helvetica', 'normal');
                        doc.text(categoryLabel, pageWidth - margin - 50, yPosition + 10);
                    }
                    
                    // Description
                    doc.setTextColor(...textColor);
                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'normal');
                    const description = this.wrapText(doc, project.description, pageWidth - 2 * margin - 20);
                    doc.text(description, margin + 10, yPosition + 25);
                    
                    // Technologies
                    if (project.technologies) {
                        doc.setTextColor(...lightGray);
                        doc.setFontSize(9);
                        doc.text(`⚙️ ${project.technologies}`, margin + 10, yPosition + 40);
                    }
                    
                    // Liens
                    let linkY = yPosition + 50;
                    if (project.link) {
                        doc.setTextColor(...primaryColor);
                        doc.setFontSize(9);
                        doc.text('🔗 Voir le projet', margin + 10, linkY);
                    }
                    
                    if (project.github) {
                        doc.setTextColor(51, 51, 51);
                        doc.text('🐙 GitHub', margin + 80, linkY);
                    }
                    
                    // Date
                    doc.setTextColor(...lightGray);
                    doc.setFontSize(8);
                    const date = new Date(project.createdAt).toLocaleDateString('fr-FR');
                    doc.text(`📅 ${date}`, pageWidth - margin - 50, linkY);
                    
                    yPosition += 70;
                });
            }
            
            // Pied de page
            const totalPages = doc.internal.getNumberOfPages();
            for (let i = 1; i <= totalPages; i++) {
                doc.setPage(i);
                doc.setTextColor(...lightGray);
                doc.setFontSize(8);
                doc.text(
                    `Portfolio généré le ${new Date().toLocaleDateString('fr-FR')} • Page ${i}/${totalPages}`,
                    pageWidth / 2,
                    pageHeight - 10,
                    { align: 'center' }
                );
            }
            
            // Sauvegarder
            const fileName = `portfolio_professionnel_${new Date().toISOString().split('T')[0]}.pdf`;
            doc.save(fileName);
            
            Logger.success('PDF professionnel généré', { fileName });
            return true;
            
        } catch (error) {
            Logger.error('Erreur génération PDF', { error: error.message });
            throw error;
        }
    }
    
    wrapText(doc, text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let currentLine = '';
        
        words.forEach(word => {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const textWidth = doc.getTextWidth(testLine);
            
            if (textWidth > maxWidth && currentLine) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        });
        
        if (currentLine) {
            lines.push(currentLine);
        }
        
        return lines.slice(0, 3); // Limiter à 3 lignes
    }
    
    getCategoryLabel(category) {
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
}

// Initialiser l'exporteur PDF
window.addEventListener('DOMContentLoaded', () => {
    window.pdfExporter = new ProfessionalPDFExporter();
});