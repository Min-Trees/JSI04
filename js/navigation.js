// Navigation functionality

// Toggle sidebar on mobile
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    });
}

// Close sidebar when clicking overlay
if (overlay) {
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
}

// Mapping section IDs to lessons
function getLessonForSection(sectionId) {
    if (!window.lessons) return null;
    
    for (const [lessonKey, lesson] of Object.entries(window.lessons)) {
        for (const section of lesson.sections) {
            if (section.id === sectionId) {
                return lessonKey;
            }
        }
    }
    return null;
}

// Handle navigation links
document.addEventListener('DOMContentLoaded', () => {
    console.log('Navigation.js loaded');
    console.log('renderLesson available?', typeof window.renderLesson);
    console.log('lessons available?', typeof window.lessons);
    
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Get target section
            const targetId = link.getAttribute('href').substring(1);
            
            // Find which lesson contains this section
            const lessonKey = getLessonForSection(targetId);
            
            if (lessonKey && typeof window.renderLesson === 'function') {
                // Render the correct lesson first
                window.renderLesson(lessonKey);
                
                // Update nav section titles active state
                const navSections = document.querySelectorAll('.nav-section-title');
                navSections.forEach((s, index) => {
                    s.classList.remove('active');
                    if (`lesson${index + 1}` === lessonKey) {
                        s.classList.add('active');
                    }
                });
                
                // Wait a bit for DOM to update, then scroll to section
                setTimeout(() => {
                    const targetSection = document.getElementById(targetId);
                    if (targetSection) {
                        targetSection.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }, 100);
            } else {
                // Fallback: try to scroll if section exists
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
            
            // Close sidebar on mobile
            if (window.innerWidth < 1024) {
                sidebar.classList.remove('open');
                overlay.classList.remove('active');
            }
        });
    });
    
    // Mapping nav section titles to lesson keys
    const lessonMapping = {
        0: 'lesson0',      // Buổi 0: Kiến thức nền tảng
        1: 'lesson1',      // Buổi 1: Firebase
        2: 'lesson2',      // Buổi 2: API
        3: 'lesson3',      // Buổi 3: Chatbot
        4: 'lessonCRUD',   // Buổi 4: CRUD & Data Management
        5: 'lessonDebug',  // Bonus: Debug & Best Practices
        6: 'lesson4'       // Bonus: Git & GitHub
    };
    
    // Handle lesson switching from sidebar sections
    const navSections = document.querySelectorAll('.nav-section-title');
    console.log('Found nav sections:', navSections.length);
    
    navSections.forEach((title, index) => {
        title.style.cursor = 'pointer';
        title.addEventListener('click', () => {
            const lessonKey = lessonMapping[index] || `lesson${index}`;
            
            console.log('Clicked lesson:', lessonKey);
            console.log('Available lessons:', window.lessons ? Object.keys(window.lessons) : 'lessons not loaded');
            
            // Check if renderLesson function exists
            if (typeof window.renderLesson === 'function') {
                window.renderLesson(lessonKey);
                
                // Update active state
                navSections.forEach(s => s.classList.remove('active'));
                title.classList.add('active');
            } else {
                console.error('renderLesson function not found');
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Close sidebar on mobile
            if (window.innerWidth < 1024) {
                const sidebar = document.getElementById('sidebar');
                const overlay = document.getElementById('overlay');
                if (sidebar) sidebar.remove('open');
                if (overlay) overlay.classList.remove('active');
            }
        });
    });
});

// Update active link on scroll
function updateActiveLink() {
    const sections = document.querySelectorAll('.lesson-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Throttle scroll event
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveLink();
    });
});
