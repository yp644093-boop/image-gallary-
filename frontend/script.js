/**
 * Image Gallery Logic - Premium Version
 * 
 * Features:
 * - Client-side filtering and Search
 * - Light/Dark Mode with Persistence
 * - Accessible Lightbox with Download/Share/Fullscreen
 * - Scroll-Reveal Animations (Intersection Observer)
 * - Masonry Grid Support
 */

const galleryData = [
    {
        id: 1,
        title: "Mountain Serenity",
        category: "nature",
        tags: ["mountain", "mist", "green", "landscape"],
        url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=90",
        alt: "Mist-covered green mountains under a soft sky"
    },
    {
        id: 2,
        title: "Urban Geometry",
        category: "urban",
        tags: ["architecture", "building", "modern", "glass"],
        url: "https://images.unsplash.com/photo-1449156001437-12499d3f0f15?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1449156001437-12499d3f0f15?auto=format&fit=crop&w=1600&q=90",
        alt: "Symmetric modern architecture with glass reflections"
    },
    {
        id: 3,
        title: "Portrait of Thought",
        category: "people",
        tags: ["man", "portrait", "suit", "pensive"],
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=90",
        alt: "A pensive man looking into the distance"
    },
    {
        id: 4,
        title: "System Core",
        category: "tech",
        tags: ["circuit", "electronics", "cpu", "blue"],
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=90",
        alt: "Glowing blue circuit board close-up"
    },
    {
        id: 5,
        title: "Deep Forest Rays",
        category: "nature",
        tags: ["forest", "trees", "sunlight", "beams"],
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=90",
        alt: "Sunlight filtering through tall forest trees"
    },
    {
        id: 6,
        title: "City Lights",
        category: "urban",
        tags: ["city", "skyscrapers", "night", "lights"],
        url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=90",
        alt: "Dusk cityscape with illuminated skyscrapers"
    },
    {
        id: 7,
        title: "Digital Nomad",
        category: "people",
        tags: ["woman", "laptop", "work", "cafe"],
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=90",
        alt: "Woman focused on her laptop in a cafe"
    },
    {
        id: 8,
        title: "Neural Networks",
        category: "tech",
        tags: ["code", "programming", "laptop", "matrix"],
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=90",
        alt: "Laptop displaying code on a desk"
    },
    {
        id: 9,
        title: "Autumn Whispers",
        category: "nature",
        tags: ["valley", "river", "autumn", "fall", "forest"],
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=90",
        alt: "Lush valley with a winding river and fall colors"
    },
    {
        id: 10,
        title: "Coastal Breeze",
        category: "nature",
        tags: ["beach", "tropical", "sea", "ocean", "palm"],
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=90",
        alt: "Tropical beach with turquoise water and palm trees"
    },
    {
        id: 11,
        title: "Alpine Peaks",
        category: "nature",
        tags: ["snow", "mountain", "peak", "cold", "sky"],
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=100",
        fullUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=100",
        alt: "Snow-capped mountain peaks under a clear sky"
    },
    {
        id: 12,
        title: "Desert Silence",
        category: "nature",
        tags: ["desert", "sand", "dunes", "sunset", "orange"],
        url: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=1600&q=90",
        alt: "Vast sand dunes in the desert at sunset"
    },
    {
        id: 13,
        title: "Glass Pavilion",
        category: "urban",
        tags: ["architecture", "modern", "glass", "minimal"],
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=90",
        alt: "Modern glass building reflecting the blue sky"
    },
    {
        id: 14,
        title: "Cyberpunk Alley",
        category: "urban",
        tags: ["neon", "night", "city", "street"],
        url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1600&q=90",
        alt: "Neon-lit city street at night with wet pavement"
    },
    {
        id: 15,
        title: "Quantum Processor",
        category: "tech",
        tags: ["hardware", "future", "gold", "detail"],
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=90",
        alt: "Macro shot of a gold-plated computer chip"
    },
    {
        id: 16,
        title: "Abstract Innovation",
        category: "tech",
        tags: ["light", "motion", "abstract", "blue"],
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=90",
        alt: "Glow of blue light representing data flow"
    },
    {
        id: 17,
        title: "Market Day",
        category: "people",
        tags: ["culture", "market", "tradition", "colorful"],
        url: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=1600&q=90",
        alt: "People browsing colorful stalls at an outdoor market"
    },
    {
        id: 18,
        title: "Street Musician",
        category: "people",
        tags: ["music", "guitar", "art", "performance"],
        url: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
        fullUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=90",
        alt: "A street musician playing guitar with passion"
    }
];

// App State
let currentImages = [...galleryData];
let currentIndex = 0;
let activeFilter = 'all';
let searchQuery = '';

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('gallery-search');
const themeToggle = document.getElementById('theme-toggle');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('close-lightbox');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const downloadBtn = document.getElementById('download-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const shareBtn = document.getElementById('share-btn');

/**
 * Renders the gallery with current filters and search
 */
function renderGallery() {
    galleryGrid.innerHTML = '';
    
    currentImages = galleryData.filter(item => {
        const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
        const searchTarget = (item.title + ' ' + item.category + ' ' + (item.tags ? item.tags.join(' ') : '')).toLowerCase();
        const matchesSearch = searchTarget.includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
        
    if (currentImages.length === 0) {
        galleryGrid.innerHTML = `
            <div class="loader">
                <p>No results found for "${searchQuery}"</p>
                <button class="filter-btn" onclick="clearFilters()" style="margin-top: 1rem">Clear All</button>
            </div>`;
        return;
    }

    currentImages.forEach((item, index) => {
        const figure = document.createElement('figure');
        figure.className = 'gallery-item';
        figure.setAttribute('role', 'listitem');
        figure.setAttribute('tabindex', '0');
        
        figure.innerHTML = `
            <img src="${item.url}" alt="${item.alt}" loading="lazy">
            <div class="item-overlay">
                <h3 class="item-title">${item.title}</h3>
                <span class="item-category">${item.category}</span>
            </div>
        `;
        
        figure.addEventListener('click', () => openLightbox(index));
        figure.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') openLightbox(index);
        });
        
        galleryGrid.appendChild(figure);
        observer.observe(figure);
    });
}

function clearFilters() {
    activeFilter = 'all';
    searchQuery = '';
    searchInput.value = '';
    filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
    renderGallery();
}

/**
 * Theme Management
 */
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.setAttribute('data-lucide', theme === 'light' ? 'sun' : 'moon');
        lucide.createIcons();
    }
}

/**
 * Lightbox Functions
 */
function openLightbox(index) {
    currentIndex = index;
    const item = currentImages[currentIndex];
    
    lightboxImg.src = item.fullUrl;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.title;
    
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
    if (document.fullscreenElement) document.exitFullscreen();
}

function navigateLightbox(direction) {
    currentIndex = (currentIndex + direction + currentImages.length) % currentImages.length;
    const item = currentImages[currentIndex];
    
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        lightboxImg.src = item.fullUrl;
        lightboxImg.alt = item.alt;
        lightboxCaption.textContent = item.title;
        lightboxImg.style.opacity = '1';
    }, 200);
}

// Action Buttons
if (downloadBtn) {
    downloadBtn.addEventListener('click', async () => {
        const item = currentImages[currentIndex];
        window.open(item.fullUrl, '_blank');
    });
}

if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            lightbox.requestFullscreen().catch(err => console.error(err));
        } else {
            document.exitFullscreen();
        }
    });
}

if (shareBtn) {
    shareBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
            const original = shareBtn.innerHTML;
            shareBtn.innerHTML = '<i data-lucide="check"></i>';
            lucide.createIcons();
            setTimeout(() => {
                shareBtn.innerHTML = original;
                lucide.createIcons();
            }, 2000);
        });
    });
}

/**
 * Intersection Observer for Reveal Animation
 */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

/**
 * Event Listeners
 */
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        renderGallery();
    });
});

let searchTimeout;
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchQuery = e.target.value;
            renderGallery();
        }, 300);
    });
}

if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
if (prevBtn) prevBtn.addEventListener('click', () => navigateLightbox(-1));
if (nextBtn) nextBtn.addEventListener('click', () => navigateLightbox(1));

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') navigateLightbox(1);
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderGallery();
});