document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Load Content from JSON ---
    fetch('assets/content.json')
        .then(response => response.json())
        .then(data => {
            populateContent(data);
        })
        .catch(error => console.error('Error loading content:', error));

    // --- 2. Mobile Menu Toggle ---
    const toggleBtn = document.querySelector('.header__toggle');
    const navMenu = document.querySelector('.header__nav');

    toggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Toggle icon between bars and times
        const icon = toggleBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // --- 3. Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navMenu.classList.remove('active'); // Close menu on click
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

function populateContent(data) {
    // Brand
    document.title = `${data.brand.name} | ${data.brand.tagline}`;
    
    // Hero
    setText('hero-pre', data.hero.preheader);
    setText('hero-title', data.hero.headline);
    setText('hero-sub', data.hero.subhead);
    setText('hero-cta', data.hero.cta);

    // Generated About
    setText('about-title', data.generated.aboutTitle);
    setText('about-text', data.generated.aboutText);

    // News Grid
    const newsContainer = document.getElementById('news-grid');
    data.news.forEach(item => {
        const div = document.createElement('div');
        div.className = 'news-item';
        div.innerHTML = `<h4>${item.title}</h4><p>${item.desc}</p>`;
        newsContainer.appendChild(div);
    });

    // DLC List
    const dlcList = document.getElementById('dlc-list');
    data.dlc.list.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        dlcList.appendChild(li);
    });

    // Generated Reviews
    const reviewsContainer = document.getElementById('reviews-grid');
    data.generated.reviews.forEach(review => {
        const div = document.createElement('div');
        div.className = 'review-card';
        div.innerHTML = `<p>"${review.text}"</p><span>- ${review.user}</span>`;
        reviewsContainer.appendChild(div);
    });
}

// Helper
function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}