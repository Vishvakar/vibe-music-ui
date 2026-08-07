document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Frontend Database (Songs Array) ---
    // Contains at least 2 songs for each requested category and artist.
    const songs = [
        // Taylor Swift (Pop / Chill)
        { id: 1, title: "Anti-Hero", artist: "Taylor Swift", category: "Pop", cover: "https://picsum.photos/id/11/200", src: "audio/anti-hero.mp3" },
        { id: 2, title: "Cardigan", artist: "Taylor Swift", category: "Chill", cover: "https://picsum.photos/id/12/200", src: "audio/cardigan.mp3" },
        // Drake (Hip Hop / Workout)
        { id: 3, title: "God's Plan", artist: "Drake", category: "Hip Hop", cover: "https://picsum.photos/id/13/200", src: "audio/gods-plan.mp3" },
        { id: 4, title: "Nonstop", artist: "Drake", category: "Workout", cover: "https://picsum.photos/id/14/200", src: "audio/nonstop.mp3" },
        // A.R. Rahman (Tamil / Chill)
        { id: 5, title: "Munbe Vaa", artist: "A.R. Rahman", category: "Tamil", cover: "https://picsum.photos/id/15/200", src: "audio/munbe-vaa.mp3" },
        { id: 6, title: "Nila Kaigirathu", artist: "A.R. Rahman", category: "Tamil", cover: "https://picsum.photos/id/16/200", src: "audio/nila.mp3" },
        // Anirudh (Tamil / Workout)
        { id: 7, title: "Naa Ready", artist: "Anirudh", category: "Tamil", cover: "https://picsum.photos/id/17/200", src: "audio/naa-ready.mp3" },
        { id: 8, title: "Badass", artist: "Anirudh", category: "Workout", cover: "https://picsum.photos/id/18/200", src: "audio/badass.mp3" },
        // Ariana Grande (Pop)
        { id: 9, title: "7 rings", artist: "Ariana Grande", category: "Pop", cover: "https://picsum.photos/id/19/200", src: "audio/7rings.mp3" },
        { id: 10, title: "Positions", artist: "Ariana Grande", category: "Pop", cover: "https://picsum.photos/id/20/200", src: "audio/positions.mp3" },
        // Bad Bunny (Hip Hop / Pop)
        { id: 11, title: "Tití Me Preguntó", artist: "Bad Bunny", category: "Hip Hop", cover: "https://picsum.photos/id/21/200", src: "audio/titi.mp3" },
        { id: 12, title: "Ojitos Lindos", artist: "Bad Bunny", category: "Pop", cover: "https://picsum.photos/id/22/200", src: "audio/ojitos.mp3" },
        // Rock
        { id: 13, title: "Bohemian Rhapsody", artist: "Queen", category: "Rock", cover: "https://picsum.photos/id/23/200", src: "audio/bohemian.mp3" },
        { id: 14, title: "Sweet Child O' Mine", artist: "Guns N' Roses", category: "Rock", cover: "https://picsum.photos/id/24/200", src: "audio/sweet-child.mp3" },
        // Telugu
        { id: 15, title: "Butta Bomma", artist: "Armaan Malik", category: "Telugu", cover: "https://picsum.photos/id/25/200", src: "audio/butta.mp3" },
        { id: 16, title: "Srivalli", artist: "Sid Sriram", category: "Telugu", cover: "https://picsum.photos/id/26/200", src: "audio/srivalli.mp3" },
        // Lo-fi
        { id: 17, title: "Lofi Study", artist: "ChilledCow", category: "Lo-fi", cover: "https://picsum.photos/id/27/200", src: "audio/lofi1.mp3" },
        { id: 18, title: "Midnight Stroll", artist: "Ghostrifter", category: "Lo-fi", cover: "https://picsum.photos/id/28/200", src: "audio/lofi2.mp3" }
    ];

    // --- 2. Audio Player State & DOM Elements ---
    let currentSongIndex = 0;
    let isPlaying = false;
    let audio = new Audio(); // HTML5 Audio Object

    // Player Elements
    const mainPlayBtn = document.getElementById("main-play-btn");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const playBtnIcon = mainPlayBtn.querySelector("i");
    const playerTitle = document.getElementById("player-title");
    const playerArtist = document.getElementById("player-artist");
    const playerCover = document.getElementById("player-cover");
    const heroPlayBtn = document.getElementById("hero-play-btn");
    
    // Progress & Volume Elements
    const progressBar = document.getElementById("progress-bar");
    const progressContainer = document.getElementById("progress-container");
    const currentTimeEl = document.getElementById("current-time");
    const totalDurationEl = document.getElementById("total-duration");
    const volumeBar = document.getElementById("volume-bar");
    const volumeContainer = document.getElementById("volume-container");

    // --- 3. Render Songs in Main Grid ---
    const songGrid = document.getElementById("main-song-grid");
    
    function renderSongGrid() {
        songGrid.innerHTML = ""; // Clear existing
        songs.forEach((song, index) => {
            const card = document.createElement("article");
            card.className = "card song-card";
            card.innerHTML = `
                <div class="card-img-wrapper">
                    <img src="${song.cover}" alt="${song.title}">
                    <button class="card-play-btn" data-index="${index}"><i class="fa-solid fa-play"></i></button>
                </div>
                <h4>${song.title}</h4>
                <p>${song.artist} • ${song.category}</p>
            `;
            songGrid.appendChild(card);
        });

        // Add click event to dynamic play buttons in the grid
        document.querySelectorAll(".card-play-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const index = e.currentTarget.getAttribute("data-index");
                loadSong(parseInt(index));
                playSong();
            });
        });
    }
    renderSongGrid();

    // --- 4. Audio Control Functions ---
    function loadSong(index) {
        currentSongIndex = index;
        const song = songs[currentSongIndex];
        
        playerTitle.innerText = song.title;
        playerArtist.innerText = song.artist;
        playerCover.src = song.cover;
        audio.src = song.src;
        
        // Reset progress bar visually
        progressBar.style.width = `0%`;
    }

    function playSong() {
        isPlaying = true;
        playBtnIcon.classList.remove("fa-circle-play");
        playBtnIcon.classList.add("fa-circle-pause");
        audio.play().catch(e => console.log("Audio file missing, please add real MP3s to your folder."));
    }

    function pauseSong() {
        isPlaying = false;
        playBtnIcon.classList.remove("fa-circle-pause");
        playBtnIcon.classList.add("fa-circle-play");
        audio.pause();
    }

    // Play/Pause Button Logic
    mainPlayBtn.addEventListener("click", () => {
        if (isPlaying) pauseSong();
        else playSong();
    });

    if(heroPlayBtn) {
        heroPlayBtn.addEventListener("click", () => {
            if (isPlaying) pauseSong();
            else playSong();
        });
    }

    // Next & Previous Buttons
    function nextSong() {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
        if (isPlaying) playSong();
    }

    function prevSong() {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadSong(currentSongIndex);
        if (isPlaying) playSong();
    }

    nextBtn.addEventListener("click", nextSong);
    prevBtn.addEventListener("click", prevSong);
    audio.addEventListener("ended", nextSong); // Auto-play next

    // --- 5. Progress Bar & Time Update ---
    function formatTime(time) {
        if (isNaN(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    audio.addEventListener("timeupdate", (e) => {
        const { currentTime, duration } = e.srcElement;
        
        // Update progress bar width
        if(duration) {
            const progressPercent = (currentTime / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            progressBar.querySelector('::after'); // Ensures pseudo-element follows
        }
        
        // Update time text
        currentTimeEl.innerText = formatTime(currentTime);
    });

    audio.addEventListener("loadedmetadata", () => {
        totalDurationEl.innerText = formatTime(audio.duration);
    });

    // Click on progress bar to seek
    progressContainer.addEventListener("click", (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    });

    // --- 6. Volume Control ---
    audio.volume = 0.6; // Default volume 60%
    volumeBar.style.width = "60%";

    volumeContainer.addEventListener("click", (e) => {
        const width = volumeContainer.clientWidth;
        const clickX = e.offsetX;
        const newVolume = clickX / width;
        
        audio.volume = newVolume;
        volumeBar.style.width = `${newVolume * 100}%`;
    });

    // --- 7. Search Bar View Recommendation ---
    const searchInput = document.getElementById("search-input");
    const searchResultsBox = document.getElementById("search-results");

    searchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase().trim();
        searchResultsBox.innerHTML = ""; // Clear old results
        
        if (term.length === 0) {
            searchResultsBox.classList.remove("active");
            return;
        }

        // Filter songs by title, artist, or category
        const filteredSongs = songs.filter(song => 
            song.title.toLowerCase().includes(term) || 
            song.artist.toLowerCase().includes(term) ||
            song.category.toLowerCase().includes(term)
        );

        if (filteredSongs.length > 0) {
            searchResultsBox.classList.add("active");
            
            filteredSongs.forEach(song => {
                const item = document.createElement("div");
                item.className = "search-result-item";
                item.innerHTML = `
                    <img src="${song.cover}" alt="Cover">
                    <div class="info">
                        <h4>${song.title}</h4>
                        <p>${song.artist}</p>
                    </div>
                `;
                
                // Click result to play it
                item.addEventListener("click", () => {
                    const originalIndex = songs.findIndex(s => s.id === song.id);
                    loadSong(originalIndex);
                    playSong();
                    searchResultsBox.classList.remove("active");
                    searchInput.value = ""; // Clear input
                });
                
                searchResultsBox.appendChild(item);
            });
        } else {
            searchResultsBox.classList.remove("active");
        }
    });

    // Hide search results when clicking outside
    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !searchResultsBox.contains(e.target)) {
            searchResultsBox.classList.remove("active");
        }
    });

    // --- 8. UI Interactions (Like, Mobile Menu, Scroll) ---
    const likeBtn = document.getElementById("like-btn");
    likeBtn.addEventListener("click", () => {
        const icon = likeBtn.querySelector("i");
        likeBtn.classList.toggle("liked");
        if (likeBtn.classList.contains("liked")) {
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
        } else {
            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
        }
    });

    const mobileBtn = document.getElementById("mobile-btn");
    const sidebar = document.getElementById("sidebar");
    mobileBtn.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileBtn.contains(e.target) && sidebar.classList.contains("active")) {
                sidebar.classList.remove("active");
            }
        }
    });

    const mainContent = document.querySelector(".main-content");
    const scrollTopBtn = document.getElementById("scroll-top");
    mainContent.addEventListener("scroll", () => {
        if (mainContent.scrollTop > 300) {
            scrollTopBtn.classList.add("visible");
        } else {
            scrollTopBtn.classList.remove("visible");
        }
    });
    scrollTopBtn.addEventListener("click", () => {
        mainContent.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Fade-in Sections on Scroll
    const faders = document.querySelectorAll(".fade-in");
    const appearOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("appear");
            observer.unobserve(entry.target);
        });
    }, appearOptions);
    faders.forEach(fader => appearOnScroll.observe(fader));

    // Button Ripple Effect
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = btn.getBoundingClientRect();
            const circle = document.createElement('span');
            circle.classList.add('circle');
            const diameter = Math.max(btn.clientWidth, btn.clientHeight);
            const radius = diameter / 2;
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            const ripple = btn.querySelector('.circle');
            if (ripple) ripple.remove();
            btn.appendChild(circle);
        });
    });

    // Active Nav Highlighting
    const navItems = document.querySelectorAll(".sidebar-nav ul li");
    navItems.forEach(item => {
        item.addEventListener("click", function() {
            navItems.forEach(nav => nav.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // --- 9. Initialize ---
    loadSong(currentSongIndex); // Load first song on startup
});