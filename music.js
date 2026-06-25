// Carrega o ficheiro de música local
const audio = new Audio('musica.mp3');
audio.loop = true;

const playPauseBtn = document.getElementById('music-toggle');
const btnIcon = playPauseBtn.querySelector('.material-symbols-outlined');

function updateIcon() {
    if (audio.paused) {
        btnIcon.textContent = 'play_arrow';
    } else {
        btnIcon.textContent = 'pause';
    }
}

window.addEventListener('load', () => {
    const isPlaying = localStorage.getItem('gemu_music_playing') === 'true';
    const savedTime = localStorage.getItem('gemu_music_time');

    if (savedTime) audio.currentTime = parseFloat(savedTime);
    
    if (isPlaying) {
        audio.play().catch(() => {
            console.log("Autoplay retido pelo navegador. Clica no player para iniciar!");
            localStorage.setItem('gemu_music_playing', 'false');
            updateIcon();
        });
    }
    updateIcon();
});

setInterval(() => {
    if (!audio.paused) {
        localStorage.setItem('gemu_music_time', audio.currentTime);
    }
}, 1000);

playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        localStorage.setItem('gemu_music_playing', 'true');
    } else {
        audio.pause();
        localStorage.setItem('gemu_music_playing', 'false');
    }
    updateIcon();
});