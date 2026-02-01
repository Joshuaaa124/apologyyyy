document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const initialPage = document.getElementById('initial-page');
    const letterPage = document.getElementById('letter-page');
    const pleasePopup = document.getElementById('please-popup');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const backBtn = document.getElementById('back-btn');
    const closePopupBtn = document.getElementById('close-popup');
    
    // Create floating hearts
    createFloatingHearts();
    
    // Yes button click - show letter
    yesBtn.addEventListener('click', function() {
        initialPage.classList.remove('active');
        letterPage.classList.add('active');
        
        // Add a subtle animation to the letter
        const letter = document.querySelector('.letter');
        letter.style.transform = 'translateY(20px)';
        letter.style.opacity = '0';
        
        setTimeout(() => {
            letter.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
            letter.style.transform = 'translateY(0)';
            letter.style.opacity = '1';
        }, 50);
    });
    
    // No button click - show "please" popup
    noBtn.addEventListener('click', function() {
        pleasePopup.style.display = 'flex';
        
        // Add a fun effect to the no button
        noBtn.innerHTML = '<i class="fas fa-heart-crack"></i> Are you sure?';
        noBtn.style.background = 'linear-gradient(to right, #ffccd5, #ffb3c6)';
        noBtn.style.color = '#ff4d6d';
        
        // Reset after a moment
        setTimeout(() => {
            noBtn.innerHTML = '<i class="fas fa-times-circle"></i> No, thanks';
            noBtn.style.background = '#f8f9fa';
            noBtn.style.color = '#666';
        }, 1500);
    });
    
    // Close popup button click
    closePopupBtn.addEventListener('click', function() {
        pleasePopup.style.display = 'none';
        
        // After closing popup, automatically show the letter
        initialPage.classList.remove('active');
        letterPage.classList.add('active');
        
        // Add a subtle animation to the letter
        const letter = document.querySelector('.letter');
        letter.style.transform = 'translateY(20px)';
        letter.style.opacity = '0';
        
        setTimeout(() => {
            letter.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
            letter.style.transform = 'translateY(0)';
            letter.style.opacity = '1';
        }, 50);
    });
    
    // Back button click - go to initial page
    backBtn.addEventListener('click', function() {
        letterPage.classList.remove('active');
        initialPage.classList.add('active');
        
        // Add a heartbeat animation to the heart icon
        const heartIcon = document.querySelector('.heart-icon');
        heartIcon.style.animation = 'none';
        
        setTimeout(() => {
            heartIcon.style.animation = 'heartbeat 1.5s infinite';
        }, 10);
    });
    
    // Close popup if clicked outside
    pleasePopup.addEventListener('click', function(e) {
        if (e.target === pleasePopup) {
            pleasePopup.style.display = 'none';
        }
    });
    
    // Create floating hearts animation
    function createFloatingHearts() {
        const heartsContainer = document.querySelector('.floating-hearts');
        
        // Create multiple hearts
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤';
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            heart.style.color = `rgba(255, ${77 + Math.random() * 50}, ${109 + Math.random() * 50}, ${0.2 + Math.random() * 0.3})`;
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            
            // Animation
            const duration = Math.random() * 30 + 20;
            const delay = Math.random() * 10;
            heart.style.animation = `floatAround ${duration}s linear ${delay}s infinite`;
            
            heartsContainer.appendChild(heart);
        }
    }
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background-color: rgba(255, 255, 255, 0.7);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});