// Browser download URLs
const browserLinks = {
    chrome: 'https://www.google.com/chrome/',
    firefox: 'https://www.mozilla.org/firefox/new/',
    edge: 'https://www.microsoft.com/edge',
    safari: 'https://www.apple.com/safari/',
    opera: 'https://www.opera.com/'
};

// Add click event listeners to download buttons
document.addEventListener('DOMContentLoaded', function() {
    // Chrome download button
    const chromeBtn = document.querySelector('.browser-card.chrome .download-btn');
    chromeBtn.addEventListener('click', () => window.open(browserLinks.chrome, '_blank'));

    // Firefox download button
    const firefoxBtn = document.querySelector('.browser-card.firefox .download-btn');
    firefoxBtn.addEventListener('click', () => window.open(browserLinks.firefox, '_blank'));

    // Edge download button
    const edgeBtn = document.querySelector('.browser-card.edge .download-btn');
    edgeBtn.addEventListener('click', () => window.open(browserLinks.edge, '_blank'));

    // Safari download button
    const safariBtn = document.querySelector('.browser-card.safari .download-btn');
    safariBtn.addEventListener('click', () => window.open(browserLinks.safari, '_blank'));

    // Opera download button
    const operaBtn = document.querySelector('.browser-card.opera .download-btn');
    operaBtn.addEventListener('click', () => window.open(browserLinks.opera, '_blank'));

    // "How do I update my browser?" button
    const updateBtn = document.querySelector('.update-button');
    updateBtn.addEventListener('click', function() {
        alert('To update your browser:\n\n1. Open your current browser settings\n2. Look for "About" or "Help" section\n3. Check for updates\n4. Follow the installation instructions\n\nOr download a modern browser using the options below!');
    });

    // Add hover effects for browser cards
    const browserCards = document.querySelectorAll('.browser-card');
    browserCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
            this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
});