const trackCards = document.querySelectorAll('.track-card');
const navItems = document.querySelectorAll('.nav-item');
const playlistItems = document.querySelectorAll('.sidebar .playlist-item');

trackCards.forEach((card) => {
    card.addEventListener('click', () => {
        trackCards.forEach(c => c.classList.remove('active'));
        
        card.classList.add('active');
        
        console.log('Now playing:', card.querySelector('h3').textContent);
    });
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

playlistItems.forEach(item => {
    item.addEventListener('click', () => {
        console.log('Playlist clicked:', item.textContent);
    });
});
