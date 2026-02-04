// Custom JavaScript for "Untuk Kamu" Website

// Music Modal - Show on page load
window.addEventListener('load', () => {
    const musicModal = document.getElementById('musicModal');
    const backgroundMusic = document.getElementById('background-music');
    
    // Show modal after 300ms for smooth experience
    setTimeout(() => {
        musicModal.classList.remove('hidden');
    }, 300);
    
    // Close modal only when play button is clicked
    if (backgroundMusic) {
        backgroundMusic.addEventListener('play', () => {
            closeMusic();
        });
    }
});

// Close music modal function
function closeMusic() {
    const musicModal = document.getElementById('musicModal');
    musicModal.classList.add('hidden');
}

// Close modal when clicking the close button
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMusic);
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const musicModal = document.getElementById('musicModal');
        if (musicModal && !musicModal.classList.contains('hidden')) {
            closeMusic();
        }
    }
});

// Smooth scrolling for navigation (if added later)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Gallery hover effect (already in CSS, but can add JS enhancements if needed)
const galleryItems = document.querySelectorAll('.gallery-item img');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'scale(1.05)';
    });
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1)';
    });
});

// Music player controls for audio element
const audioElement = document.getElementById('background-music');
const playPauseBtn = document.getElementById('play-pause-btn');

if (audioElement && playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
        if (audioElement.paused) {
            audioElement.play();
            playPauseBtn.innerHTML = '⏸️ Pause';
        } else {
            audioElement.pause();
            playPauseBtn.innerHTML = '▶️ Play';
        }
    });
}

// Letter section animation (fade in on scroll)
const letterSection = document.querySelector('.letter-section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.5 });

if (letterSection) {
    letterSection.style.opacity = '0';
    letterSection.style.transform = 'translateY(20px)';
    letterSection.style.transition = 'opacity 1s ease, transform 1s ease';
    observer.observe(letterSection);
}

// Footer year update (if needed)
const footerYear = document.querySelector('.footer p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2026', currentYear);
}

// Show music modal when music section comes into view
const musicSection = document.getElementById('music');
const musicModal = new bootstrap.Modal(document.getElementById('musicModal'));

const musicObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            musicModal.show();
            musicObserver.unobserve(entry.target); // Show only once
        }
    });
}, { threshold: 0.5 });

if (musicSection) {
    musicObserver.observe(musicSection);
}

// Handle play music button
document.getElementById('playMusicBtn').addEventListener('click', () => {
    const audio = document.getElementById('background-music');
    if (audio) {
        audio.play().then(() => {
            const musicModal = bootstrap.Modal.getInstance(document.getElementById('musicModal'));
            musicModal.hide();
            // Update button text to Pause
            const playPauseBtn = document.getElementById('play-pause-btn');
            if (playPauseBtn) {
                playPauseBtn.innerHTML = '⏸️ Pause';
            }
        }).catch(e => {
            console.log('Play failed:', e);
        });
    }
});

// Attempt to autoplay the Spotify embed
const spotifyIframe = document.querySelector('#music iframe');
if (spotifyIframe) {
    // Try to trigger play on page load (may be blocked by browser)
    window.addEventListener('load', () => {
        try {
            // This may not work due to browser autoplay policies
            const iframeWindow = spotifyIframe.contentWindow;
            if (iframeWindow) {
                iframeWindow.postMessage({command: 'play'}, '*');
            }
        } catch (e) {
            console.log('Autoplay blocked by browser policy');
        }
    });

    // Alternative: Add click to play functionality
    document.addEventListener('click', () => {
        try {
            const iframeWindow = spotifyIframe.contentWindow;
            if (iframeWindow) {
                iframeWindow.postMessage({command: 'play'}, '*');
            }
        } catch (e) {
            console.log('Play command failed');
        }
    }, { once: true }); // Only once to avoid multiple triggers
}
