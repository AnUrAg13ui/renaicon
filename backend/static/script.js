// Renaicon - Main JavaScript File

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    html.classList.add('dark');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
        const theme = html.classList.contains('dark') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
}

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Smooth Scroll to Consultation Form
function scrollToConsultation() {
    const consultationSection = document.getElementById('consultation');
    if (consultationSection) {
        consultationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// API Configuration
const API_BASE_URL = '/api'; // Relative path for production

// Consultation Form Submission
const consultationForm = document.getElementById('consultationForm');
if (consultationForm) {
    consultationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = consultationForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Submitting...';
        submitBtn.disabled = true;

        const formData = {
            full_name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            qualification: document.getElementById('qualification').value
        };

        try {
            const response = await fetch(`${API_BASE_URL}/consultations/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                showToast('Consultation request submitted successfully! We will contact you soon.', 'success');
                consultationForm.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Error:', error);
            showToast('Failed to submit consultation. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };

    updateCounter();
}

// Intersection Observer for Counter Animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            animateCounter(entry.target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
});

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} text-xl"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Load Featured Courses
async function loadFeaturedCourses() {
    const container = document.getElementById('featuredCoursesContainer');
    if (!container) return;

    try {
        // Try getting featured first
        let response = await fetch(`${API_BASE_URL}/courses/?featured=true`);
        if (!response.ok) throw new Error('API not available');
        let courses = await response.json();

        // If no featured courses manually set, get generic latest ones
        if (courses.length === 0) {
            response = await fetch(`${API_BASE_URL}/courses/`);
            if (response.ok) {
                const allCourses = await response.json();
                courses = allCourses.slice(0, 3);
            }
        }

        if (courses.length === 0) {
            container.innerHTML = getEmptyStateHTML(
                'Coming Soon',
                'We are currently curating our exclusive legal courses. Check back shortly.',
                'fa-university'
            );
            return;
        }

        renderCourses(courses, container);
    } catch (error) {
        console.error('Error loading featured courses:', error);
        container.innerHTML = getEmptyStateHTML(
            'Coming Soon',
            'We are currently curating our exclusive legal courses. Check back shortly.',
            'fa-university'
        );
    }
}

// Load All Courses
async function loadAllCourses() {
    const container = document.getElementById('allCoursesContainer');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/courses/`);
        if (!response.ok) throw new Error('API not available');
        const courses = await response.json();

        if (courses.length === 0) {
            container.innerHTML = getEmptyStateHTML(
                'No Courses Available',
                'Our catalog is currently being updated.',
                'fa-book'
            );
            return;
        }

        renderCourses(courses, container, true);
    } catch (error) {
        console.error('Error loading all courses:', error);
        container.innerHTML = getEmptyStateHTML(
            'No Courses Available',
            'Our catalog is currently being updated.',
            'fa-book'
        );
    }
}

// Load My Courses
async function loadMyCourses() {
    const container = document.getElementById('myCoursesContainer');
    if (!container) return;

    // Check login
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) {
        window.location.href = 'login.html';
        return;
    }
    const user = JSON.parse(userStr);

    document.getElementById('loading').classList.remove('hidden');

    try {
        const response = await fetch(`${API_BASE_URL}/courses/my_courses/?email=${user.email}`);
        if (!response.ok) throw new Error('API not available');
        const courses = await response.json();

        document.getElementById('loading').classList.add('hidden');

        if (courses.length === 0) {
            container.innerHTML = getEmptyStateHTML(
                'No Enrollments Yet',
                'You haven\'t enrolled in any courses yet. Browse our catalog to get started!',
                'fa-graduation-cap'
            );
            // Add a Browse button below the empty state
            container.innerHTML += `
                <div class="col-span-full text-center mt-[-20px]">
                    <a href="courses.html" class="btn-primary inline-block">Browse Courses</a>
                </div>
            `;
            return;
        }

        renderCourses(courses, container, false, true); // true for isMyCourses
    } catch (error) {
        console.error('Error loading my courses:', error);
        document.getElementById('loading').classList.add('hidden');
        container.innerHTML = getEmptyStateHTML(
            'No Enrollments Yet',
            'You haven\'t enrolled in any courses yet. Browse our catalog to get started!',
            'fa-graduation-cap'
        );
        // Add a Browse button below the empty state
        container.innerHTML += `
            <div class="col-span-full text-center mt-[-20px]">
                <a href="courses.html" class="btn-primary inline-block">Browse Courses</a>
            </div>
        `;
    }
}

// Render Helper for Courses
function renderCourses(coursesList, container, isFullList = false, isMyCourses = false) {
    container.innerHTML = coursesList.map(course => `
        <div class="course-card">
            <div class="overflow-hidden h-[200px]">
                <img src="${course.image_url || course.image || 'https://via.placeholder.com/500x300/d97706/ffffff?text=Renaicon+Course'}" 
                     alt="${course.title}" 
                     class="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                     onerror="this.src='https://via.placeholder.com/500x300/d97706/ffffff?text=Course+Image'">
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-playfair font-bold text-gray-900 dark:text-white mb-3 text-ellipsis overflow-hidden whitespace-nowrap">${course.title}</h3>
                <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">${course.description}</p>
                <div class="space-y-2 mb-4">
                    <div class="flex items-center text-gray-600 dark:text-gray-400">
                        <i class="fas fa-clock mr-2 text-amber-600"></i>
                        <span>${course.duration}</span>
                    </div>
                    ${!isMyCourses ? `
                    <div class="flex items-center text-gray-600 dark:text-gray-400">
                        <i class="fas fa-laptop mr-2 text-amber-600"></i>
                        <span>${course.mode}</span>
                    </div>
                    <div class="flex items-center text-gray-900 dark:text-white font-bold text-xl">
                        <i class="fas fa-tag mr-2 text-amber-600"></i>
                        <span>${course.price}</span>
                    </div>
                    ` : ''}
                </div>
                ${isMyCourses ? `
                <button class="btn-primary w-full bg-green-600 hover:bg-green-700">
                    <i class="fas fa-play mr-2"></i>
                    Start Learning
                </button>
                ` : `
                <button onclick="applyCourse(${course.id}, '${course.title}')" class="btn-primary w-full">
                    <i class="fas ${isFullList ? 'fa-credit-card' : 'fa-arrow-right'} mr-2"></i>
                    ${isFullList ? 'Apply Now' : 'View Details'}
                </button>
                `}
            </div>
        </div>
    `).join('');
}

// Apply for Course
async function applyCourse(courseId, courseTitle) {
    // Check if user is logged in
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) {
        showToast('Please login to apply for courses', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    const user = JSON.parse(userStr);
    const applyBtn = document.querySelector(`button[onclick*="applyCourse(${courseId}"]`);
    const originalText = applyBtn ? applyBtn.innerHTML : '';

    if (applyBtn) {
        applyBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Applying...';
        applyBtn.disabled = true;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/courses/${courseId}/enroll/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: user.name,
                email: user.email
            })
        });

        if (response.ok) {
            showToast(`Application sent for ${courseTitle}! Check your email.`, 'success');
        } else {
            throw new Error('Application failed');
        }
    } catch (error) {
        console.error('Error applying:', error);
        showToast('Failed to apply. Please try again.', 'error');
    } finally {
        if (applyBtn) {
            applyBtn.innerHTML = originalText;
            applyBtn.disabled = false;
        }
    }
}

// Helper for Empty State
function getEmptyStateHTML(title, message, iconClass = 'fa-folder-open') {
    return `
        <div class="col-span-full text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div class="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas ${iconClass} text-3xl text-gray-400 dark:text-gray-500"></i>
            </div>
            <h3 class="text-2xl font-playfair font-bold text-gray-900 dark:text-white mb-2">${title}</h3>
            <p class="text-gray-500 dark:text-gray-400 max-w-md mx-auto">${message}</p>
        </div>
    `;
}

// Load Blogs
async function loadBlogs() {
    const container = document.getElementById('blogsContainer');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/blogs/`);
        if (!response.ok) throw new Error('API not available');
        const blogs = await response.json();

        if (blogs.length === 0) {
            container.innerHTML = getEmptyStateHTML(
                'No Blogs Published Yet',
                'Stay tuned! Our legal experts are working on insightful articles for you.',
                'fa-newspaper'
            );
            return;
        }

        container.innerHTML = blogs.map(blog => `
            <div class="blog-card">
                <div class="overflow-hidden h-[200px]">
                    <img src="${blog.image_url || blog.image || 'https://via.placeholder.com/500x300/d97706/ffffff?text=Renaicon+Blog'}" 
                         alt="${blog.title}" 
                         class="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                         onerror="this.src='https://via.placeholder.com/500x300/d97706/ffffff?text=Blog+Image'">
                </div>
                <div class="p-6">
                    <div class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                        <i class="fas fa-calendar mr-2"></i>
                        <span>${new Date(blog.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <h3 class="text-2xl font-playfair font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">${blog.title}</h3>
                    <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">${blog.summary}</p>
                    ${blog.pdf_url ? `
                    <a href="${blog.pdf_url}" class="btn-primary inline-flex" download target="_blank">
                        <i class="fas fa-download mr-2"></i>
                        Download PDF
                    </a>
                    ` : ''}
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading blogs:', error);
        container.innerHTML = getEmptyStateHTML(
            'No Blogs Published Yet',
            'Stay tuned! Our legal experts are working on insightful articles for you.',
            'fa-newspaper'
        );
    }
}

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // Simple validation or real backend call
        if (email && password) {
            // Create a dummy user object (In real app, get this from backend response)
            const user = {
                name: email.split('@')[0], // Use part of email as name for now
                email: email,
                role: 'Student'
            };

            // Save to localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));

            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    });
}

// Check Login Status and Update Navbar
function checkLoginState() {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) return; // Not logged in

    const user = JSON.parse(userStr);

    // Find the login button (desktop)
    const navLinks = document.querySelector('.hidden.md\\:flex.items-center.space-x-8');
    const loginBtn = navLinks ? navLinks.querySelector('a[href="login.html"]') : null;

    if (loginBtn) {
        // Create Profile Dropdown HTML
        const profileHtml = `
            <div class="relative group">
                <button class="flex items-center space-x-2 focus:outline-none">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold text-lg">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>
                    <div class="text-left hidden lg:block">
                        <p class="text-sm font-bold text-gray-900 dark:text-white leading-none">${user.name}</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">Student</p>
                    </div>
                    <i class="fas fa-chevron-down text-xs text-gray-500 ml-1"></i>
                </button>
                
                <!-- Dropdown Menu -->
                <div class="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 hidden group-hover:block transition-all duration-200 border border-gray-100 dark:border-gray-700 z-50">
                    <div class="px-4 py-2 border-b border-gray-100 dark:border-gray-700 mb-2">
                        <p class="text-sm text-gray-900 dark:text-white font-semibold">Signed in as</p>
                        <p class="text-xs text-gray-500 truncate">${user.email}</p>
                    </div>
                    <a href="#" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                        <i class="fas fa-user-circle mr-2 w-5"></i> My Profile
                    </a>
                    <a href="my-courses.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                        <i class="fas fa-book-reader mr-2 w-5"></i> My Courses
                    </a>
                    <div class="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                    <button onclick="logout()" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                        <i class="fas fa-sign-out-alt mr-2 w-5"></i> Logout
                    </button>
                </div>
            </div>
        `;

        // Replace Login button with Profile HTML
        const profileContainer = document.createElement('div');
        profileContainer.innerHTML = profileHtml;
        loginBtn.replaceWith(profileContainer);
    }

    // Update Mobile Menu
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        const mobileLoginLink = mobileMenu.querySelector('a[href="login.html"]');
        if (mobileLoginLink) {
            const mobileProfileHtml = `
                <div class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                    <div class="flex items-center px-2 mb-4">
                        <div class="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold mr-3">
                            ${user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p class="font-bold text-gray-900 dark:text-white">${user.name}</p>
                            <p class="text-xs text-gray-500">${user.email}</p>
                        </div>
                    </div>
                    <a href="#" class="block nav-link-mobile"><i class="fas fa-user-circle mr-2"></i> My Profile</a>
                    <a href="my-courses.html" class="block nav-link-mobile"><i class="fas fa-book-reader mr-2"></i> My Courses</a>
                    <button onclick="logout()" class="w-full text-left nav-link-mobile text-red-500"><i class="fas fa-sign-out-alt mr-2"></i> Logout</button>
                </div>
             `;
            const div = document.createElement('div');
            div.innerHTML = mobileProfileHtml;
            mobileLoginLink.replaceWith(div);
        }
    }
}

// Logout Function
function logout() {
    localStorage.removeItem('currentUser');
    showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html'; // Refresh/Redirect
    }, 500);
}

// Register Form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            showToast('Passwords do not match!', 'error');
            return;
        }

        const name = document.getElementById('registerName') ? document.getElementById('registerName').value : 'User';
        const email = document.getElementById('registerEmail').value;

        // Auto login on register for demo
        const user = {
            name: name,
            email: email,
            role: 'Student'
        };
        localStorage.setItem('currentUser', JSON.stringify(user));

        showToast('Registration successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginState(); // Check login status first
    loadFeaturedCourses();
    loadAllCourses();
    loadMyCourses();
    loadBlogs();

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .course-card, .blog-card, .glass-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
