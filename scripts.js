const splash = document.getElementById('splash');
const main = document.getElementById('main');
const enterBtn = document.getElementById('enterBtn');
const bgMusic = document.getElementById('bgMusic');
const musicControls = document.getElementById('musicControls');
const toggleMusic = document.getElementById('toggleMusic');
const musicStatus = document.getElementById('musicStatus');

let isPlaying = false;

// Enter the site
enterBtn.addEventListener('click', () => {
    // Hide splash
    splash.classList.add('hidden');
    
    // Show main content
    main.classList.add('visible');
    
    // Show music controls
    musicControls.style.display = 'flex';
    
    // Play music
    bgMusic.play().then(() => {
    isPlaying = true;
    }).catch(err => {
    console.log('Playback failed:', err);
    });
});

// Toggle music play/pause
toggleMusic.addEventListener('click', () => {
    if (isPlaying) {
    bgMusic.pause();
    toggleMusic.textContent = '▶️';
    musicStatus.textContent = '你关牛魔的关👎';
    isPlaying = false;

    // Automatically turn music back on after 3 seconds
    setTimeout(() => {
        if (!isPlaying) { // Only play if it's still off
        bgMusic.play();
        toggleMusic.textContent = '⏸️';
        musicStatus.textContent = '起爆中👍';
        isPlaying = true;
        }
    }, 3000);
    } else {
    bgMusic.play();
    toggleMusic.textContent = '⏸️';
    musicStatus.textContent = '起爆中👍';
    isPlaying = true;
    }
});