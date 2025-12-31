// Video background rotation in hero section
const videoSlides = document.querySelectorAll('.video-slide');
let currentVideoIndex = 0;
let isTransitioning = false;

if (videoSlides.length > 0) {
    // Fonction pour passer à la vidéo suivante
    function playNextVideo() {
        if (isTransitioning) return;
        isTransitioning = true;
        
        // Arrêter la vidéo actuelle
        const currentVideo = videoSlides[currentVideoIndex].querySelector('video');
        if (currentVideo) {
            currentVideo.pause();
            currentVideo.currentTime = 0;
        }
        
        // Retirer la classe active
        videoSlides[currentVideoIndex].classList.remove('active');
        
        // Passer à la vidéo suivante (en boucle)
        currentVideoIndex = (currentVideoIndex + 1) % videoSlides.length;
        
        // Activer la nouvelle vidéo
        const nextVideo = videoSlides[currentVideoIndex].querySelector('video');
        if (nextVideo) {
            videoSlides[currentVideoIndex].classList.add('active');
            nextVideo.currentTime = 0;
            
            const playPromise = nextVideo.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    isTransitioning = false;
                }).catch(error => {
                    console.log('Video autoplay prevented:', error);
                    isTransitioning = false;
                });
            } else {
                isTransitioning = false;
            }
        } else {
            isTransitioning = false;
        }
    }

    // Écouter la fin de chaque vidéo
    videoSlides.forEach((slide, index) => {
        const video = slide.querySelector('video');
        if (video) {
            // S'assurer que la vidéo n'a pas l'attribut loop
            video.removeAttribute('loop');
            
            // Écouter l'événement ended
            video.addEventListener('ended', () => {
                if (slide.classList.contains('active') && !isTransitioning) {
                    playNextVideo();
                }
            });
            
            // Vérification périodique pour s'assurer que la transition se fait
            video.addEventListener('timeupdate', () => {
                if (slide.classList.contains('active') && !isTransitioning) {
                    // Si on est très proche de la fin (à 0.2 secondes près)
                    if (video.duration > 0 && video.currentTime >= video.duration - 0.2) {
                        playNextVideo();
                    }
                }
            });
        }
    });

    // Démarrer la première vidéo
    const firstVideo = videoSlides[0].querySelector('video');
    if (firstVideo) {
        firstVideo.removeAttribute('loop');
        firstVideo.play().catch(error => {
            console.log('Video autoplay prevented:', error);
        });
    }
}

// Navigation smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Reset message
    formMessage.className = 'form-message';
    formMessage.textContent = '';
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate required fields
    if (!data.nom || !data.email || !data.telephone || !data['type-demande'] || !data.message) {
        showMessage('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }
    
    if (!data.rgpd) {
        showMessage('Veuillez accepter l\'utilisation de vos données.', 'error');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showMessage('Veuillez entrer une adresse email valide.', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('.btn-submit');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Envoi en cours...';
    submitButton.disabled = true;
    
    try {
        // Simulate form submission (replace with actual API call)
        await simulateFormSubmission(data);
        
        // Success
        showMessage('Votre demande a été envoyée avec succès ! Nous vous contacterons sous 24h.', 'success');
        contactForm.reset();
        
        // In a real implementation, you would send the data to your server:
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
        // const result = await response.json();
        
    } catch (error) {
        showMessage('Une erreur est survenue. Veuillez réessayer ou nous contacter directement.', 'error');
    } finally {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});

function simulateFormSubmission(data) {
    return new Promise((resolve) => {
        // Simulate API delay
        setTimeout(() => {
            console.log('Form data:', data);
            resolve(data);
        }, 1000);
    });
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }, 5000);
    }
}

// Add scroll effect to header
const header = document.querySelector('.header');
let lastScrollTop = 0;
let scrollThreshold = 100; // Seuil pour déclencher l'effet

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Ajouter la classe 'scrolled' quand on dépasse 50px
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
        header.classList.remove('hidden');
        lastScrollTop = currentScroll;
        return;
    }
    
    // Gérer l'affichage/masquage du header selon la direction du scroll
    if (currentScroll > scrollThreshold) {
        if (currentScroll > lastScrollTop) {
            // Scroll vers le bas - cacher le header
            header.classList.add('hidden');
        } else {
            // Scroll vers le haut - afficher le header
            header.classList.remove('hidden');
        }
    } else {
        // Près du haut de la page - toujours afficher
        header.classList.remove('hidden');
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}, { passive: true });

// Animate service cards on scroll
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

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add active state to navigation links on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});
