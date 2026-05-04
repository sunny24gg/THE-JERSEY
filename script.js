document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = hamburger.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(8px, -8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // --- Music Data ---
    const songs = [
        { name: "Spirit Of Jersey", path: "assets/music/Spirit Of Jersey - SenSongsmp3.Co.mp3", desc: "The anthem of a dreamer's comeback." },
        { name: "Padhe Padhe", path: "assets/music/Padhe Padhe - SenSongsmp3.Co.mp3", desc: "A soulful melody of love and longing." },
        { name: "Adhento Gaani", path: "assets/music/Adhento Gaani Vunnapaatuga - SenSongsmp3.Co.mp3", desc: "The magic of unexpected moments." },
        { name: "Prapanchame Alaa", path: "assets/music/Prapanchame Alaa - SenSongsmp3.Co.mp3", desc: "Emotionally charged musical journey." },
        { name: "Aarambhame Le", path: "assets/music/Aarambhame Le - SenSongsmp3.Co.mp3", desc: "The beginning of an epic saga." },
        { name: "Needa Padadhani", path: "assets/music/Needa Padadhani - SenSongsmp3.Co.mp3", desc: "Deep reflections of a father's love." }
    ];

    const musicList = document.getElementById('music-list');
    let currentAudio = null;
    let currentCard = null;

    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.className = 'music-card cinema-card fade-up';
        card.innerHTML = `
            <div class="icon-badge music-badge"><span>🎵</span></div>
            <div class="music-info">
                <h3 style="margin-bottom: 5px; color: var(--ivory);">${song.name}</h3>
                <p style="font-size: 0.8rem; color: var(--gray);">${song.desc}</p>
            </div>
            
            <div class="equalizer">
                <span></span><span></span><span></span><span></span><span></span>
            </div>

            <div class="player-controls" style="display: flex; align-items: center; gap: 15px; margin-top: 25px;">
                <button class="play-btn" style="width: 45px; height: 45px; border-radius: 50%; background: var(--gold); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--bg-main); font-size: 1rem;"><i class="fas fa-play"></i></button>
                <div class="progress-container" style="flex: 1; height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; position: relative; cursor: pointer;">
                    <div class="progress-bar" style="position: absolute; height: 100%; background: var(--gold); width: 0%; border-radius: 2px;"></div>
                </div>
                <span class="duration" style="font-size: 0.75rem; color: var(--gray);">00:00</span>
            </div>
            <audio src="${song.path}"></audio>
        `;
        musicList.appendChild(card);
        observer.observe(card);
    });

    // Music Player Logic
    musicList.addEventListener('click', (e) => {
        const playBtn = e.target.closest('.play-btn');
        if (!playBtn) return;

        const card = playBtn.closest('.music-card');
        const audio = card.querySelector('audio');
        const icon = playBtn.querySelector('i');
        const progressBar = card.querySelector('.progress-bar');
        const durationDisplay = card.querySelector('.duration');

        if (currentAudio && currentAudio !== audio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            currentCard.querySelector('.play-btn i').classList.replace('fa-pause', 'fa-play');
            currentCard.classList.remove('playing');
        }

        if (audio.paused) {
            audio.play();
            icon.classList.replace('fa-play', 'fa-pause');
            card.classList.add('playing');
            currentAudio = audio;
            currentCard = card;
        } else {
            audio.pause();
            icon.classList.replace('fa-pause', 'fa-play');
            card.classList.remove('playing');
        }

        audio.ontimeupdate = () => {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = `${progress}%`;
            
            let mins = Math.floor(audio.currentTime / 60);
            let secs = Math.floor(audio.currentTime % 60);
            durationDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        };

        audio.onended = () => {
            icon.classList.replace('fa-pause', 'fa-play');
            card.classList.remove('playing');
            progressBar.style.width = '0%';
        };
    });

    // --- Gallery Data ---
    const galleryImages = [
        "assets/Actor Nani Jersey Movie poster Sketch - Adhira creARTive.jpg",
        "assets/Jersey moment nani.jpg",
        "assets/WIN.jpg",
        "assets/download (5).jpg",
        "assets/download (6).jpg",
        "assets/download (8).jpg",
        "assets/Nani jersey (1).jpg"
    ];

    const galleryContainer = document.getElementById('gallery-container');
    galleryImages.forEach(src => {
        const item = document.createElement('div');
        item.className = 'gallery-item fade-up';
        item.innerHTML = `
            <img src="${src}" alt="Jersey Image">
            <div class="gallery-overlay">
                <i class="fas fa-expand-alt"></i>
                <p>View Frame 🎞️</p>
            </div>
        `;
        galleryContainer.appendChild(item);
        observer.observe(item);
    });

    // --- Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    galleryContainer.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item');
        if (!item) return;
        const src = item.querySelector('img').src;
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // --- Stadium Particles ---
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 3 + 1;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDuration = Math.random() * 10 + 5 + 's';
        p.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(p);
    }

});
