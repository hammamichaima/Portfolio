# Modern Developer Portfolio

A fully functional, accessible, and customizable portfolio website with contact form data persistence and admin panel.

## ✨ Features

- **Responsive Design** - Works on all devices and screen sizes
- **Dark/Light Theme** - Toggle between themes with persistence
- **Contact Form** - Saves submissions to localStorage with admin panel
- **Accessibility** - WCAG compliant with keyboard navigation and screen reader support
- **Performance Optimized** - Fast loading with smooth animations
- **Project Filtering** - Filter projects by category
- **Admin Panel** - View and manage contact form submissions
- **Security** - XSS protection and input sanitization

## 🚀 Quick Start

### 1. Setup
1. Download/clone all files to your web directory
2. Open `index.html` in your browser
3. Customize your content in `js/data.js`

### 2. Customization
Edit `js/data.js` to update:
- Personal information (name, email, social links)
- About section content
- Skills and technologies
- Project portfolio
- Work experience
- Testimonials

### 3. Testing
- Open `test.html` to run automated tests
- Visit `admin.html` to view contact form submissions
- Follow the testing guide in `TESTING.md`

## 📁 File Structure

```
Portfolio/
├── index.html          # Main portfolio page
├── admin.html          # Contact submissions admin panel
├── test.html           # Automated testing page
├── TESTING.md          # Comprehensive testing guide
├── README.md           # This file
├── css/
│   └── style.css       # All styles with accessibility features
├── js/
│   ├── data.js         # Portfolio content data
│   ├── main.js         # Main functionality
│   ├── storage.js      # Contact form data storage
│   └── test.js         # Automated test suite
└── assets/
    └── images/         # Project thumbnails and images
```

## 🧪 How to Test

### Method 1: Automated Testing
1. Open `test.html` in your browser
2. Click "Run Tests" button
3. View results in the console
4. All tests should pass ✅

### Method 2: Manual Testing
1. **Contact Form:**
   - Fill out and submit the contact form
   - Check `admin.html` to see saved submissions
   - Test form validation with invalid data

2. **Navigation:**
   - Click all navigation links
   - Test mobile menu on small screens
   - Use keyboard navigation (Tab key)

3. **Theme Toggle:**
   - Click theme toggle button
   - Verify theme persists after page reload

4. **Accessibility:**
   - Use Tab key to navigate
   - Test with screen reader
   - Check color contrast

### Method 3: Browser Dev Tools
1. Open browser Developer Tools (F12)
2. Run Lighthouse audit for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO
3. Aim for 90+ scores in all categories

## 🔧 Configuration

### Contact Form Setup
The contact form uses localStorage by default. For production:

1. **Email Integration:**
   ```javascript
   // In js/main.js, replace the storage save with:
   fetch('/api/contact', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(submissionData)
   })
   ```

2. **Database Integration:**
   - Set up backend API endpoint
   - Replace localStorage calls with API calls
   - Add server-side validation

### Content Updates
Edit `js/data.js`:
```javascript
const PORTFOLIO_DATA = {
  brand: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  // ... update all fields
};
```

### Styling Customization
Edit CSS variables in `css/style.css`:
```css
:root {
  --accent: #7c5cff;        /* Primary color */
  --bg: #060a13;            /* Background */
  --text: #e8eef8;          /* Text color */
  /* ... other variables */
}
```

## 🌐 Deployment

### Static Hosting (Recommended)
- **Netlify:** Drag and drop the folder
- **Vercel:** Connect GitHub repository
- **GitHub Pages:** Enable in repository settings

### Traditional Hosting
1. Upload all files to web server
2. Ensure `index.html` is in root directory
3. Configure HTTPS (recommended)

### Before Going Live
1. Update all content in `js/data.js`
2. Add real project images to `assets/images/`
3. Test contact form functionality
4. Run accessibility audit
5. Optimize images for web

## 🔒 Security Features

- **XSS Protection:** All user input is sanitized
- **Safe Links:** External links use `rel="noopener noreferrer"`
- **Input Validation:** Client-side and server-side validation
- **Content Security:** No inline scripts or styles

## ♿ Accessibility Features

- **Keyboard Navigation:** Full keyboard support
- **Screen Readers:** Proper ARIA labels and roles
- **Focus Management:** Visible focus indicators
- **Color Contrast:** WCAG AA compliant
- **Reduced Motion:** Respects user preferences
- **Skip Links:** Quick navigation for assistive technology

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🐛 Troubleshooting

### Contact Form Not Working
1. Check browser console for errors
2. Verify localStorage is enabled
3. Ensure `storage.js` is loaded

### Theme Not Persisting
1. Check localStorage permissions
2. Verify theme toggle event listeners
3. Clear browser cache and try again

### Mobile Menu Issues
1. Test on actual mobile device
2. Check viewport meta tag
3. Verify touch event handlers

### Performance Issues
1. Optimize images (use WebP format)
2. Minify CSS/JS files
3. Enable browser caching
4. Use CDN for assets

## 📊 Performance Targets

- **Loading Speed:** < 3 seconds
- **Lighthouse Score:** 90+ in all categories
- **Core Web Vitals:**
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Run tests with `test.html`
4. Submit pull request

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🆘 Support

If you encounter issues:
1. Check the `TESTING.md` guide
2. Run automated tests in `test.html`
3. Check browser console for errors
4. Verify all files are properly uploaded

---

**Ready to launch your portfolio? 🚀**

1. Customize `js/data.js` with your information
2. Add your project images to `assets/images/`
3. Test everything with `test.html`
4. Deploy to your favorite hosting platform!