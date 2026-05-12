/* --- Case Study Data --- */
const projectData = {
    auth: {
        title: "Login / Sign Up Page",
        heroImg: "assets/login-main-auth.png",
        figmaLink: "https://www.figma.com/design/4XwXRgLdBF5Y3TbzVXLUBY/Untitled?node-id=0-1&m=dev&t=pKTGUwoA9RTQWo9h-1",
        overview: "A clean and modern authentication UI designed to make login and registration simple, friendly, and easy to understand. The project includes welcome, sign-up, and login screens with social login options, rounded input fields, clear CTA buttons, and a soft visual style.",
        problem: "Users often find registration processes daunting or cluttered. The goal was to strip away cognitive load and provide a high-trust, aesthetically pleasing gateway into a digital product.",
        objective: "To create a simple, modern, and user-friendly authentication experience that helps users easily sign up, log in, and switch between screens without confusion.",
        goals: [
            "Make the authentication flow easy to understand",
            "Create a clean and minimal interface",
            "Use strong CTA buttons for user actions",
            "Add social login options for faster access",
            "Maintain consistent spacing, color, and typography"
        ],
        layoutGrid: "The design uses a single-column mobile-focused card layout with consistent vertical spacing. Each screen follows a centered alignment system with rounded containers, balanced margins, and clear hierarchy between headings and inputs.",
        uxDecisions: [
            "Social login icons are placed near the top for faster access",
            "Rounded input fields create a softer and more modern feel",
            "Password visibility icon improves usability",
            "CTA buttons use high contrast to guide user action"
        ],
        outcome: "The final UI presents a clean, modern, and beginner-friendly authentication flow. The screens are visually consistent and easy to navigate.",
        colors: ["#7D83FF", "#D9D8FF", "#F8F8F8", "#1E1E1E"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        finalScreens: [
            "assets/welcome-screen.png",
            "assets/signup-screen-1.png",
            "assets/signup-screen-2.png",
            "assets/login-screen.png"
        ]
    },
    donut: {
        title: "Donut Ordering Landing Page",
        heroImg: "assets/strawberry-donut.png",
        figmaLink: "https://www.figma.com/design/N8yvm15tsm99zpDL8UAmny/Donuts?m=dev&t=dwrYYm5jWXvZMngc-1",
        overview: "This project is a modern and visually engaging donut ordering landing page designed to create a playful and attractive food browsing experience. The interface focuses on product presentation, clean navigation, and visually rich UI elements.",
        problem: "Designing for food products requires striking a balance between high-impact visuals and functional navigation. The goal was to build a brand presence that feels as indulgent and enjoyable as the product.",
        objective: "To design a modern food landing page that highlights donut products in an engaging way while maintaining simple navigation.",
        goals: [
            "Create visually attractive product presentation",
            "Improve focus on featured donut flavors",
            "Build a playful and modern food brand feel",
            "Use flavor-based color themes for visual variation"
        ],
        layoutGrid: "The layout uses a two-column hero section with text content on the left and featured donut visuals on the right. It follows a desktop-first grid structure with consistent spacing.",
        uxDecisions: [
            "Used oversized product images to improve engagement",
            "Added flavor previews for quick browsing",
            "Used high-contrast CTA buttons for ordering actions",
            "Added floating ingredients for a playful experience"
        ],
        outcome: "The final landing page creates a modern and visually rich donut browsing experience with strong product focus and playful branding.",
        colors: ["#F7C7D0", "#FF4F74", "#4A1F14", "#E8C9A8"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        finalScreens: [
            "assets/vanilla-donut.png",
            "assets/chocolate-donut.png",
            "assets/strawberry-donut.png"
        ]
    },
    shopper: {
        title: "Shopper – Clothing Ecommerce",
        heroImg: "assets/clothing-site-design.png",
        figmaLink: "https://www.figma.com/design/uW94HirlnnnaAbadWU3spM/Untitled?node-id=0-1&m=dev&t=dwrYYm5jWXvZMngc-1",
        overview: "This project is a modern fashion ecommerce website concept designed to create a visually bold and engaging shopping experience. The interface focuses on featured collections and strong visual hierarchy.",
        problem: "Modern fashion audiences demand a shopping experience that feels as premium as the clothes themselves. Standard layouts often fail to capture brand personality.",
        objective: "To design a modern ecommerce fashion platform that improves product visibility and creates strong visual engagement.",
        goals: [
            "Create a premium fashion-focused interface",
            "Improve product showcase visibility",
            "Use strong visual hierarchy for featured products",
            "Create a visually memorable brand identity"
        ],
        layoutGrid: "The website uses a modern multi-section grid layout with centered product showcases. It features a split hero layout and structured gallery grids.",
        uxDecisions: [
            "Used minimal navigation to reduce clutter",
            "Highlighted active menu sections using yellow indicators",
            "Large product visuals improve browsing experience",
            "Added visual contrast between products and background"
        ],
        outcome: "The final ecommerce interface creates a stylish and modern fashion browsing experience with organized product presentation and luxury aesthetics.",
        colors: ["#000000", "#F5F233", "#F8D2DC", "#FFFFFF"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        finalScreens: [
            "assets/arrival.png",
            "assets/product.png",
            "assets/new-drop.png"
        ]
    },
    comicverse: {
        title: "ComicVerse – Comic Reading Web App",
        heroImg: "assets/comics.png",
        figmaLink: "https://www.figma.com/design/jxArERw9W6ADAf8QZTGqdj/login?m=dev&t=dwrYYm5jWXvZMngc-1",
        overview: "ComicVerse is a modern comic and manga reading web app designed to provide users with a clean and organized reading experience. The interface focuses on category management, browsing, extension support, and personalized comic libraries.",
        problem: "Comic readers often struggle with cluttered interfaces. The goal was to provide a unified space that prioritizes reading content and organization.",
        objective: "To create a clean and user-friendly comic reading platform that allows users to browse collections and manage sources through a smooth mobile-first experience.",
        goals: [
            "Simplify comic browsing and navigation",
            "Create an organized library management system",
            "Improve readability and visual hierarchy",
            "Add support for comic source extensions",
            "Create a friendly onboarding and authentication flow"
        ],
        layoutGrid: "The app uses a mobile-first layout with card-based content organization and vertically structured navigation. It features rounded containers and a responsive grid for comic cards.",
        uxDecisions: [
            "Used bottom navigation for easier one-hand interaction",
            "Added category filtering for manga/manhwa organization",
            "Created extension management screens for flexibility",
            "Used large thumbnails to improve discoverability",
            "Maintained minimal visual clutter for reading focus"
        ],
        outcome: "The final web app delivers a modern and organized comic reading experience with strong usability and clean mobile-focused UI design.",
        colors: ["#7D83FF", "#F5F5F5", "#1E1E1E", "#E9E9F5", "#5B6EFF"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        finalScreens: [
            "assets/extenions.png",
            "assets/homescreen.png",
            "assets/library.png",
            "assets/login-page.png",
            "assets/welcome-page.png"
        ]
    }
};

/* --- UI LOGIC --- */
const mainView = document.getElementById('main-portfolio');
const caseStudyView = document.getElementById('case-study-view');
const mainNav = document.getElementById('main-nav');
const dynamicContent = document.getElementById('cs-dynamic-content');

function openCaseStudy(id) {
    const data = projectData[id];
    if (!data) return;

    const goalsList = data.goals.map(g => `<li style="margin-bottom: 0.5rem; font-size: 0.95rem;">${g}</li>`).join('');
    const uxList = data.uxDecisions.map(d => `<li style="margin-bottom: 0.5rem; font-size: 0.95rem;">${d}</li>`).join('');
    const screenGallery = data.finalScreens.map(s => `
        <div class="gallery-item" style="max-width: ${id === 'comicverse' || id === 'auth' ? '320px' : '100%'}; margin: 0 auto;">
            <img src="${s}" class="gallery-img" loading="lazy" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
        </div>
    `).join('');

    dynamicContent.innerHTML = `
        <div class="cs-hero">
            <img src="${data.heroImg}" class="cs-hero-img" onerror="this.src='https://placehold.co/1600x900/18181b/ffffff?text=Image+Path+Error'">
            <div class="cs-header-content">
                <h1 style="font-size: clamp(2rem, 6vw, 3.5rem); margin-bottom: 0.8rem; line-height: 1.1; font-weight: 700;">${data.title}</h1>
                <div style="display: flex; flex-wrap: wrap; gap: 15px; align-items: center;">
                    <div class="skill-pill" style="font-size: 0.7rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);">${data.tools}</div>
                    ${data.figmaLink ? `<a href="${data.figmaLink}" target="_blank" class="btn-case" style="margin-top: 0; padding: 10px 20px; font-size: 0.8rem; background: #8b5cf6; color: #fff; border: none;">View Figma Project ↗</a>` : ''}
                </div>
            </div>
        </div>
        <div class="cs-container">
            <aside class="cs-sidebar">
                <a href="#overview" class="cs-nav-item">Overview</a>
                <a href="#process" class="cs-nav-item">Process</a>
                <a href="#design-system" class="cs-nav-item">Design System</a>
                <a href="#ui-screens" class="cs-nav-item">Showcase</a>
                <a href="#outcome" class="cs-nav-item">Outcome</a>
            </aside>
            <main class="cs-content">
                <section id="overview" class="cs-section">
                    <h3>Project Overview</h3>
                    <p>${data.overview}</p>
                </section>
                <section id="process" class="cs-section">
                    <h3>The Problem & Objective</h3>
                    <p>${data.problem}</p>
                    <h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem;">Design Goals</h4>
                    <ul style="color: var(--text-secondary); padding-left: 1.2rem;">${goalsList}</ul>
                    <h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem;">UX Decisions</h4>
                    <ul style="color: var(--text-secondary); padding-left: 1.2rem;">${uxList}</ul>
                </section>
                <section id="design-system" class="cs-section">
                    <h3>Design System</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
                        <div class="card" style="padding: 1.5rem;">
                            <small style="color: var(--text-secondary); display: block; margin-bottom: 0.8rem;">Color Palette</small>
                            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                ${data.colors.map(c => `<div style="width: 60px; height: 60px; border-radius: 12px; background: ${c}; border: 1px solid rgba(255,255,255,0.1); font-size: 8px; display: flex; align-items: flex-end; padding: 4px; color: ${c === '#FFFFFF' ? '#000' : '#fff'}">${c}</div>`).join('')}
                            </div>
                        </div>
                        <div class="card" style="padding: 1.5rem;">
                            <small style="color: var(--text-secondary); display: block; margin-bottom: 0.8rem;">Typography</small>
                            <span style="font-weight: 700; font-size: 1.4rem;">${data.fonts[0]}</span>
                            <p style="font-size: 0.9rem; color: var(--text-secondary);">${data.fonts[1]} for body.</p>
                        </div>
                    </div>
                </section>
                <section id="ui-screens" class="cs-section">
                    <h3>Showcase Gallery</h3>
                    <div class="image-gallery">${screenGallery}</div>
                </section>
                <section id="outcome" class="cs-section">
                    <h3>Final Outcome</h3>
                    <p>${data.outcome}</p>
                </section>
            </main>
        </div>
    `;
    
    mainView.classList.add('fade-out');
    mainNav.style.transform = 'translateY(-100%)';
    setTimeout(() => {
        mainView.classList.add('hidden');
        caseStudyView.style.display = 'block';
        window.scrollTo(0, 0);
    }, 500);
}

function closeCaseStudy() {
    caseStudyView.style.display = 'none';
    mainView.classList.remove('hidden');
    mainNav.style.transform = 'translateY(0)';
    setTimeout(() => mainView.classList.remove('fade-out'), 50);
}

/* --- Intersection Observer --- */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            if (entry.target.tagName === 'SECTION') {
                const links = document.querySelectorAll('.nav-links a');
                links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${entry.target.id}`) link.classList.add('active');
                });
            }
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => revealObserver.observe(section));
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

window.onload = () => {
    const about = document.getElementById('about');
    if (about) {
        about.classList.add('active');
        about.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    }
};