/* ============================================
   TOKIN SUSHI BAR - MODERN MENU SCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initializeMenu();
    initializeMobileMenu();
    initializeSearch();
    initializeNavigation();
    restoreLastCategory();
});

// ============================================
// MENU INITIALIZATION
// ============================================

function initializeMenu() {
    // Add section headers to each section
    const sections = document.querySelectorAll('.menu-section');
    sections.forEach(section => {
        if (!section.querySelector('.section-header')) {
            const header = document.createElement('div');
            header.className = 'section-header';
            
            const title = document.createElement('h2');
            title.className = 'section-title';
            
            const categoryId = section.id;
            const categoryData = getCategoryData(categoryId);
            title.textContent = categoryData.icon + ' ' + categoryData.name;
            
            header.appendChild(title);
            
            if (categoryData.description) {
                const desc = document.createElement('p');
                desc.className = 'section-description';
                desc.textContent = categoryData.description;
                header.appendChild(desc);
            }
            
            section.insertBefore(header, section.firstChild);
        }
    });
}

function getCategoryData(id) {
    const categories = {
        izakaya: {
            name: 'IZAKAYA',
            icon: '🍢',
            description: 'Bar de tapas japonés con un toque nikkei'
        },
        medianos: {
            name: 'PLATOS MEDIANOS',
            icon: '🍱',
            description: ''
        },
        cevicheria: {
            name: 'CEVICHERÍA',
            icon: '🐟',
            description: ''
        },
        ramen: {
            name: 'RAMEN',
            icon: '🍜',
            description: 'Te recomendamos acompañar tu ramen con nuestra selección de onigiris'
        },
        gohan: {
            name: 'GOHAN',
            icon: '🍚',
            description: 'Base de Arroz'
        },
        sushi: {
            name: 'SUSHI',
            icon: '🍣',
            description: ''
        },
        bebidas: {
            name: 'BEBIDAS',
            icon: '🍹',
            description: ''
        },
        postres: {
            name: 'POSTRES',
            icon: '🍰',
            description: ''
        }
    };
    
    return categories[id] || { name: id.toUpperCase(), icon: '🍽️', description: '' };
}

// ============================================
// MOBILE MENU
// ============================================

function initializeMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close menu when clicking outside
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Mobile navigation items
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            switchCategory(category);
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            // Update active state in mobile menu
            mobileNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function initializeSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const searchBar = document.getElementById('searchBar');
    const searchInput = document.getElementById('menuSearch');
    const clearSearch = document.getElementById('clearSearch');
    
    if (searchToggle) {
        searchToggle.addEventListener('click', function() {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                setTimeout(() => searchInput.focus(), 300);
            }
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            performSearch(searchTerm);
            
            // Show/hide clear button
            if (searchTerm) {
                clearSearch.classList.add('active');
            } else {
                clearSearch.classList.remove('active');
            }
        });
    }
    
    if (clearSearch) {
        clearSearch.addEventListener('click', function() {
            searchInput.value = '';
            clearSearch.classList.remove('active');
            performSearch('');
            searchInput.focus();
        });
    }
}

function performSearch(searchTerm) {
    const allMenuItems = document.querySelectorAll('.menu-item');
    let visibleCount = 0;
    
    allMenuItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (searchTerm === '' || text.includes(searchTerm)) {
            item.classList.remove('hidden');
            visibleCount++;
        } else {
            item.classList.add('hidden');
        }
    });
    
    // Remove existing no-results messages
    document.querySelectorAll('.no-results').forEach(el => el.remove());
    
    // Show no results message if needed
    if (visibleCount === 0 && searchTerm !== '') {
        const activeSection = document.querySelector('.menu-section.active');
        if (activeSection) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.innerHTML = `
                <p>😕 No se encontraron resultados para "<strong>${searchTerm}</strong>"</p>
                <p style="font-size: 1rem; margin-top: 1rem;">Intenta con otro término de búsqueda</p>
            `;
            activeSection.appendChild(noResults);
        }
    }
}

// ============================================
// NAVIGATION
// ============================================

function initializeNavigation() {
    // Desktop navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            switchCategory(category);
            
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const navButtons = Array.from(document.querySelectorAll('.nav-item'));
        const activeButton = document.querySelector('.nav-item.active');
        const currentIndex = navButtons.indexOf(activeButton);
        
        if (e.key === 'ArrowDown' && currentIndex < navButtons.length - 1) {
            e.preventDefault();
            navButtons[currentIndex + 1].click();
        } else if (e.key === 'ArrowUp' && currentIndex > 0) {
            e.preventDefault();
            navButtons[currentIndex - 1].click();
        }
    });
}

function switchCategory(categoryId) {
    // Hide all sections
    const sections = document.querySelectorAll('.menu-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    const targetSection = document.getElementById(categoryId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top on mobile
        if (window.innerWidth <= 768) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Save preference
        localStorage.setItem('selectedCategory', categoryId);
        
        // Clear search when switching categories
        const searchInput = document.getElementById('menuSearch');
        if (searchInput && searchInput.value) {
            searchInput.value = '';
            document.getElementById('clearSearch').classList.remove('active');
            performSearch('');
        }
    }
}

function restoreLastCategory() {
    const savedCategory = localStorage.getItem('selectedCategory');
    if (savedCategory) {
        const categoryButton = document.querySelector(`[data-category="${savedCategory}"]`);
        if (categoryButton) {
            categoryButton.click();
        }
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu items when they're added
function observeMenuItems() {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize animations after a short delay
setTimeout(observeMenuItems, 100);

// Re-observe when switching categories
document.querySelectorAll('[data-category]').forEach(btn => {
    btn.addEventListener('click', () => {
        setTimeout(observeMenuItems, 100);
    });
});

// ============================================
// TOUCH GESTURES (Mobile)
// ============================================

let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 80;
    const diffX = touchStartX - touchEndX;
    const diffY = Math.abs(touchStartY - touchEndY);
    
    // Only process horizontal swipes (vertical scroll should work normally)
    if (Math.abs(diffX) > swipeThreshold && diffY < 50 && window.innerWidth <= 768) {
        const navButtons = Array.from(document.querySelectorAll('.mobile-nav-item'));
        const activeButton = document.querySelector('.mobile-nav-item.active');
        const currentIndex = navButtons.indexOf(activeButton);
        
        if (diffX > 0 && currentIndex < navButtons.length - 1) {
            // Swipe left - next category
            navButtons[currentIndex + 1].click();
        } else if (diffX < 0 && currentIndex > 0) {
            // Swipe right - previous category
            navButtons[currentIndex - 1].click();
        }
    }
}

// ============================================
// UTILITIES
// ============================================

// Prevent zoom on double tap (iOS)
let lastTouchEnd = 0;
document.addEventListener('touchend', function(e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Close mobile menu if resizing to desktop
        if (window.innerWidth > 768) {
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    }, 250);
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to search if needed for better performance
const searchInput = document.getElementById('menuSearch');
if (searchInput) {
    const debouncedSearch = debounce(function(e) {
        performSearch(e.target.value.toLowerCase().trim());
    }, 300);
    
    // You can uncomment this to use debounced search instead
    // searchInput.removeEventListener('input', performSearch);
    // searchInput.addEventListener('input', debouncedSearch);
}

console.log('🍣 TOKIN Sushi Bar Menu - Loaded successfully!');