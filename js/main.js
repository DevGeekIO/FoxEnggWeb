document.addEventListener("DOMContentLoaded", function() {
            
    // Ventriloc Text Splitter 
    const textTargets = document.querySelectorAll('.ventriloc-text-target');
    
    textTargets.forEach(el => {
        const text = el.innerText;
        const words = text.split(' ');
        el.innerHTML = ''; // Clear text
        
        words.forEach(word => {
            // Create wrapper structure
            const wrapper = document.createElement('span');
            wrapper.className = 'word-wrapper';
            
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.innerText = word + ' '; // Add space
            
            wrapper.appendChild(inner);
            el.appendChild(wrapper);
        });
    });

    // Intersection Observer for All Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                
                // Lusion Cards Scale Effect
                if (entry.target.classList.contains('lusion-card')) {
                    entry.target.classList.add('active');
                }

                // Ellipsus Image Curtain Effect
                if (entry.target.classList.contains('ellipsus-anim')) {
                    entry.target.classList.add('active');
                }

                // Ventriloc Word Slide Effect (Targeting the wrapper's inner span)
                if (entry.target.classList.contains('ventriloc-text-target')) {
                    const words = entry.target.querySelectorAll('.word-inner');
                    words.forEach((word, index) => {
                        setTimeout(() => {
                            word.classList.add('active');
                        }, index * 50); // Stagger delay
                    });
                }
                
                // Standard Fade Up (for paragraphs/buttons)
                if (entry.target.classList.contains('ventriloc-anim')) {
                    // Reusing the word-inner logic for simple fade up by adding inline style or class
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.transition = 'all 0.8s ease-out';
                }
            }
        });
    }, observerOptions);

    // Observe Elements
    document.querySelectorAll('.lusion-card').forEach(el => observer.observe(el));
    document.querySelectorAll('.ellipsus-anim').forEach(el => observer.observe(el));
    document.querySelectorAll('.ventriloc-text-target').forEach(el => observer.observe(el));
    
    // For simple elements (paragraphs/buttons) to fade in
    document.querySelectorAll('.ventriloc-anim').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });

    // For Video player
    const playBtn = document.querySelector("#playBtn");
    const videoContainer = document.querySelector("#videoContainer");
    const localVideo = document.querySelector("#localVideo");

    if (playBtn) {
        playBtn.addEventListener("click", () => {
            // 1. Show the video (assuming your CSS handles the 'is-playing' class)
            videoContainer.classList.add("is-playing");
            
            // 2. Unhide the video element itself if needed
            localVideo.style.display = "block"; 
            
            // 3. Play the video
            localVideo.play();
            
            // Optional: Hide the play button after clicking
            playBtn.style.display = "none"; 
        });
    }

    //for lightbox image viewer
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('close-lightbox');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    let currentIndex = 0;

    // Open Lightbox
    galleryItems.forEach((img, index) => {
        img.parentElement.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
            currentIndex = index;
            // Small delay to trigger a "pop-in" scale effect
            setTimeout(() => { lightboxImg.style.transform = 'scale(1)'; }, 10);
        });
    });

    // Close Lightbox
    const closeLightbox = () => {
        lightboxImg.style.transform = 'scale(0.9)';
        setTimeout(() => { lightbox.style.display = 'none'; }, 200);
    };

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });

    // Navigation Logic
    const showImage = (index) => {
        if (index >= galleryItems.length) currentIndex = 0;
        else if (index < 0) currentIndex = galleryItems.length - 1;
        else currentIndex = index;
        
        lightboxImg.src = galleryItems[currentIndex].src;
    };

    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex + 1); });
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex - 1); });

    // Keyboard Support (Esc to close, Arrows to navigate)
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        }
    });

    // NAVBAR SCROLL EFFECT
    const navbar = document.querySelector("header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(247, 208, 71, 0.95)";
            navbar.style.backdropFilter = "blur(10px)";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
        } else {
            navbar.style.background = "var(--color-gold)";
            navbar.style.boxShadow = "none";
        }
    });

    // MOBILE MENU TOGGLE
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');

        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('mobile-active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
});