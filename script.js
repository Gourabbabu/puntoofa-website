document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Cursor Glow Tracking
    const cursorGlow = document.getElementById('cursor-glow');
    const glowCards = document.querySelectorAll('.glow-card');
    
    document.addEventListener('mousemove', (e) => {
        // Update main cursor glow
        const x = e.clientX;
        const y = e.clientY;
        
        if (cursorGlow) {
            cursorGlow.style.left = `${x}px`;
            cursorGlow.style.top = `${y}px`;
        }
        
        // Update CSS variables on cards for hover effects
        glowCards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardX = e.clientX - rect.left;
            const cardY = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${cardX}px`);
            card.style.setProperty('--mouse-y', `${cardY}px`);
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Scroll Reveal Animation
    const sections = document.querySelectorAll('.section-title, .about-card, .social-card, .youtube-content');
    sections.forEach(el => el.classList.add('animate-on-scroll'));

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });

    // 4. Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'var(--bg-color)';
            navLinks.style.padding = '2rem';
            navLinks.style.gap = '1.5rem';
        });
    }

    // 6. Fetch Dynamic Content from JSON
    fetch('content.json')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            if (data.heroText) {
                const heroTextEl = document.getElementById('dynamic-hero-text');
                if (heroTextEl) heroTextEl.textContent = data.heroText;
            }
            if (data.youtubeVideoUrl) {
                const ytEmbedEl = document.getElementById('dynamic-yt-embed');
                if (ytEmbedEl) ytEmbedEl.src = data.youtubeVideoUrl;
            }
            if (data.socialLinks) {
                const discordLinks = document.querySelectorAll('.dynamic-discord-link');
                discordLinks.forEach(link => link.href = data.socialLinks.discord);
                
                const ytChannel = document.getElementById('dynamic-yt-channel');
                if (ytChannel) ytChannel.href = data.socialLinks.youtubeChannel;
                
                const instaLink = document.getElementById('dynamic-instagram-link');
                if (instaLink) instaLink.href = data.socialLinks.instagram;
                
                const twitchLink = document.getElementById('dynamic-twitch-link');
                if (twitchLink) twitchLink.href = data.socialLinks.twitch;
                
                const tiktokLink = document.getElementById('dynamic-tiktok-link');
                if (tiktokLink) tiktokLink.href = data.socialLinks.tiktok;
            }
            if (data.merch) {
                const merchTitle = document.getElementById('dynamic-merch-title');
                if (merchTitle) merchTitle.textContent = data.merch.title;
                
                const merchDesc = document.getElementById('dynamic-merch-desc');
                if (merchDesc) merchDesc.textContent = data.merch.description;
                
                const merchLink = document.getElementById('dynamic-merch-link');
                if (merchLink) merchLink.href = data.merch.storeUrl;
            }
        })
        .catch(error => console.error('Error fetching dynamic content:', error));
});
