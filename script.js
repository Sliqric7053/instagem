document.addEventListener('DOMContentLoaded', function() {
    // Like button functionality
    const likeButtons = document.querySelectorAll('.like-btn');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Toggle like state
            if (this.classList.contains('liked')) {
                this.classList.remove('liked');
                this.classList.remove('fas');
                this.classList.add('far');
                
                // Update like count (decrease)
                const likesElement = this.closest('.post').querySelector('.likes strong');
                const currentLikes = parseInt(likesElement.textContent.replace(/,/g, ''));
                likesElement.textContent = (currentLikes - 1).toLocaleString() + ' likes';
            } else {
                this.classList.add('liked');
                this.classList.remove('far');
                this.classList.add('fas');
                
                // Add animation
                this.classList.add('animate');
                setTimeout(() => this.classList.remove('animate'), 300);
                
                // Update like count (increase)
                const likesElement = this.closest('.post').querySelector('.likes strong');
                const currentLikes = parseInt(likesElement.textContent.replace(/,/g, ''));
                likesElement.textContent = (currentLikes + 1).toLocaleString() + ' likes';
            }
        });
    });

    // Save/bookmark functionality
    const saveButtons = document.querySelectorAll('.save-btn');
    
    saveButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('fas')) {
                this.classList.remove('fas');
                this.classList.add('far');
            } else {
                this.classList.remove('far');
                this.classList.add('fas');
            }
        });
    });

    // Follow button functionality
    const followButtons = document.querySelectorAll('.follow-btn');
    
    followButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'Follow') {
                this.textContent = 'Following';
                this.style.color = '#8e8e8e';
            } else {
                this.textContent = 'Follow';
                this.style.color = '#0095f6';
            }
        });
    });

    // Double tap to like (mobile)
    const postImages = document.querySelectorAll('.post-image img');
    
    postImages.forEach(image => {
        let tapCount = 0;
        let tapTimer;
        
        image.addEventListener('click', function() {
            tapCount++;
            
            if (tapCount === 1) {
                tapTimer = setTimeout(() => {
                    tapCount = 0;
                }, 300);
            } else if (tapCount === 2) {
                clearTimeout(tapTimer);
                tapCount = 0;
                
                // Trigger like
                const likeButton = this.closest('.post').querySelector('.like-btn');
                if (!likeButton.classList.contains('liked')) {
                    likeButton.click();
                    
                    // Show heart animation
                    showHeartAnimation(this);
                }
            }
        });
    });

    // Heart animation for double tap
    function showHeartAnimation(element) {
        const heart = document.createElement('i');
        heart.classList.add('fas', 'fa-heart');
        heart.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            color: white;
            font-size: 80px;
            pointer-events: none;
            z-index: 10;
            text-shadow: 0 0 20px rgba(0,0,0,0.3);
            animation: heartPop 1s ease-out forwards;
        `;
        
        const container = element.parentElement;
        container.style.position = 'relative';
        container.appendChild(heart);
        
        setTimeout(() => {
            container.removeChild(heart);
        }, 1000);
    }

    // Add heart animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartPop {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 0;
            }
            15% {
                transform: translate(-50%, -50%) scale(1.2);
                opacity: 1;
            }
            30% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.backgroundColor = 'white';
            this.parentElement.style.borderColor = '#a8a8a8';
        });
        
        searchInput.addEventListener('blur', function() {
            this.parentElement.style.backgroundColor = '#efefef';
            this.parentElement.style.borderColor = '#dbdbdb';
        });
    }

    // Filter the real demo posts; do not generate non-existent image URLs.
    if (searchInput) {
        const posts = [...document.querySelectorAll('.posts-container .post')];
        const status = document.querySelector('#feed-search-status');

        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim().toLocaleLowerCase();
            let matches = 0;
            posts.forEach(post => {
                const searchable = [...post.querySelectorAll('.post-info, .caption')]
                    .map(element => element.textContent).join(' ').toLocaleLowerCase();
                post.hidden = !searchable.includes(query);
                if (!post.hidden) matches++;
            });
            status.textContent = query
                ? (matches ? `${matches} matching ${matches === 1 ? 'post' : 'posts'}` : 'No matching posts.')
                : '';
        });
    }

    // Navigation active states
    const navIcons = document.querySelectorAll('.nav-right i');
    
    navIcons.forEach((icon, index) => {
        icon.addEventListener('click', function() {
            // Remove active state from all icons
            navIcons.forEach(i => i.classList.remove('active'));
            
            // Add active state to clicked icon
            this.classList.add('active');
            
            // Home icon is active by default
            if (index === 0) {
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Set home icon as active by default
    if (navIcons[0]) {
        navIcons[0].classList.add('active');
    }
});