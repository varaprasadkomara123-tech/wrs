// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Back to Top Button
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide back to top button on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'flex';
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
            setTimeout(() => {
                if (window.pageYOffset <= 300) {
                    backToTopButton.style.display = 'none';
                }
            }, 300);
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm');
        } else {
            navbar.classList.remove('shadow-sm');
        }
    });

    // Animate on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-fade-in-left, .animate-fade-in-right, .animate-fade-in-up');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.classList.add(element.classList.contains('animate-fade-in-left') ? 'animate-fade-in-left' : 
                                     element.classList.contains('animate-fade-in-right') ? 'animate-fade-in-right' : 
                                     'animate-fade-in-up');
            }
        });
    };

    // Initial check for elements in viewport
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);

    // Video placeholders
    const videoContainer = document.getElementById('video-container');
    const videoPlaceholders = [
        {
            title: 'The Power of Meditation',
            description: 'Discover how daily meditation can transform your life',
            videoId: 'dQw4w9WgXcQ'
        },
        {
            title: 'Finding Inner Peace',
            description: 'Learn techniques to find peace in your daily life',
            videoId: 'dQw4w9WgXcQ'
        },
        {
            title: 'Spiritual Growth',
            description: 'Guidance on your spiritual journey',
            videoId: 'dQw4w9WgXcQ'
        }
    ];

    // Function to create video cards
    function createVideoCard(video) {
        return `
            <div class="col-md-6 col-lg-4 mb-4 animate-fade-in-up" style="opacity: 0;">
                <div class="card h-100 shadow-sm">
                    <div class="ratio ratio-16x9">
                        <iframe src="https://www.youtube.com/embed/${video.videoId}" 
                                title="${video.title}" 
                                allowfullscreen></iframe>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${video.title}</h5>
                        <p class="card-text">${video.description}</p>
                    </div>
                </div>
            </div>
        `;
    }

    // Add video placeholders to the page
    if (videoContainer) {
        videoContainer.innerHTML = '';
        videoPlaceholders.forEach(video => {
            videoContainer.innerHTML += createVideoCard(video);
        });
    }

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('loaded');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});