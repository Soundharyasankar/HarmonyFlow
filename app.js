// API Service using Free Music Archive / JioSaavn API alternative
// Using multiple free music APIs for demo (Jamendo, Free Music Archive, etc.)
class MusicAPIService {
    constructor() {
        this.cache = new Map();
    }
    static getInstance() {
        if (!MusicAPIService.instance) {
            MusicAPIService.instance = new MusicAPIService();
        }
        return MusicAPIService.instance;
    }
    // Fetch songs from multiple free API sources
    async fetchSongs() {
        try {
            // Using multiple free music APIs for demo
            const songs = await this.fetchFromJamendo();
            if (songs.length > 0)
                return songs;
            // Fallback to sample data with real audio previews
            return this.getSampleSongsWithAudio();
        }
        catch (error) {
            console.error('Error fetching songs:', error);
            return this.getSampleSongsWithAudio();
        }
    }
    async fetchFromJamendo() {
        try {
            // Jamendo API (free music, requires API key for production)
            // For demo, using CORS proxy and public tracks
            const response = await fetch('https://api.jamendo.com/v3.0/tracks/?client_id=dcb79ae9&format=json&limit=20&include=musicinfo');
            if (!response.ok)
                throw new Error('Jamendo API failed');
            const data = await response.json();
            return data.results.map((track, index) => ({
                id: index,
                title: track.name,
                artist: track.artist_name,
                album: track.album_name || 'Single',
                genre: track.genre || 'Pop',
                duration: this.formatDuration(track.duration),
                favorite: false,
                playCount: Math.floor(Math.random() * 1000),
                coverUrl: track.album_image || `https://picsum.photos/200/200?random=${index}`,
                audioUrl: track.audio || track.preview,
                previewUrl: track.preview
            }));
        }
        catch (error) {
            console.log('Jamendo fetch failed, using fallback');
            return [];
        }
    }
    getSampleSongsWithAudio() {
        // Real working audio samples from Free Music Archive and other sources
        const sampleTracks = [
            { title: "Midnight Drive", artist: "Electronic Beats", album: "Night Visions", genre: "Electronic", duration: "3:45", cover: "https://picsum.photos/id/104/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
            { title: "Rock Revolution", artist: "The Mavericks", album: "Break Free", genre: "Rock", duration: "4:12", cover: "https://picsum.photos/id/107/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
            { title: "Jazz Fusion", artist: "Smooth Collective", album: "Urban Nights", genre: "Jazz", duration: "5:20", cover: "https://picsum.photos/id/110/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
            { title: "Pop Star", artist: "Aria Sky", album: "Dreamscape", genre: "Pop", duration: "3:30", cover: "https://picsum.photos/id/100/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
            { title: "Hip Hop Flow", artist: "Urban Poets", album: "Street Tales", genre: "Hip Hop", duration: "3:55", cover: "https://picsum.photos/id/113/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
            { title: "Electric Dreams", artist: "Synthwave Pro", album: "Retro Future", genre: "Electronic", duration: "4:08", cover: "https://picsum.photos/id/119/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
            { title: "Acoustic Soul", artist: "Emma Hart", album: "Raw Emotions", genre: "Pop", duration: "3:42", cover: "https://picsum.photos/id/115/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
            { title: "Rock Anthem", artist: "Thunder Road", album: "Unleashed", genre: "Rock", duration: "4:35", cover: "https://picsum.photos/id/116/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
            { title: "Jazz Café", artist: "Midnight Trio", album: "Late Sessions", genre: "Jazz", duration: "4:50", cover: "https://picsum.photos/id/120/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
            { title: "Indie Vibes", artist: "The Wanderers", album: "New Horizons", genre: "Indie", duration: "3:28", cover: "https://picsum.photos/id/123/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
            { title: "R&B Nights", artist: "Soulful Grace", album: "Heartbeat", genre: "R&B", duration: "4:15", cover: "https://picsum.photos/id/127/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
            { title: "Electronic Pulse", artist: "Neon Lights", album: "Digital World", genre: "Electronic", duration: "3:58", cover: "https://picsum.photos/id/130/200/200", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" }
        ];
        return sampleTracks.map((track, index) => ({
            id: index,
            title: track.title,
            artist: track.artist,
            album: track.album,
            genre: track.genre,
            duration: track.duration,
            favorite: false,
            playCount: Math.floor(Math.random() * 5000),
            coverUrl: track.cover,
            audioUrl: track.audio,
            previewUrl: track.audio
        }));
    }
    formatDuration(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}
// Main Application Class
class MusicPlayerApp {
    constructor() {
        this.filteredSongs = [];
        this.recentlyPlayed = [];
        this.currentSong = null;
        this.playlist = {
            name: "My Playlist",
            createdDate: new Date().toISOString(),
            songCount: 0,
            songs: []
        };
        this.audioPlayer = document.getElementById('audioPlayer');
        this.init();
    }
    async init() {
        await this.loadSongs();
        this.setupEventListeners();
        this.updateArtistFilter();
        this.renderPlaylist();
    }
    async loadSongs() {
        const apiService = MusicAPIService.getInstance();
        const songs = await apiService.fetchSongs();
        this.playlist.songs = songs;
        this.playlist.songCount = songs.length;
        this.filteredSongs = [...songs];
        this.updateSongCount();
    }
    setupEventListeners() {
        document.getElementById('searchInput')?.addEventListener('input', (e) => this.searchSongs(e.target.value));
        document.getElementById('genreFilter')?.addEventListener('change', (e) => this.filterByGenre(e.target.value));
        document.getElementById('artistFilter')?.addEventListener('change', (e) => this.filterByArtist(e.target.value));
        document.getElementById('sortSelect')?.addEventListener('change', (e) => this.sortBy(e.target.value));
        document.getElementById('stopButton')?.addEventListener('click', () => this.stopSong());
    }
    searchSongs(keyword) {
        const filtered = this.playlist.songs.filter(song => song.title.toLowerCase().includes(keyword.toLowerCase()));
        this.filteredSongs = filtered;
        this.renderPlaylist();
    }
    filterByGenre(genre) {
        let filtered = this.playlist.songs;
        if (genre !== 'all') {
            filtered = filtered.filter(song => song.genre === genre);
        }
        const artistFilter = document.getElementById('artistFilter').value;
        if (artistFilter !== 'all') {
            filtered = filtered.filter(song => song.artist === artistFilter);
        }
        this.filteredSongs = filtered;
        this.renderPlaylist();
    }
    filterByArtist(artist) {
        let filtered = this.playlist.songs;
        if (artist !== 'all') {
            filtered = filtered.filter(song => song.artist === artist);
        }
        const genreFilter = document.getElementById('genreFilter').value;
        if (genreFilter !== 'all') {
            filtered = filtered.filter(song => song.genre === genreFilter);
        }
        this.filteredSongs = filtered;
        this.renderPlaylist();
    }
    updateArtistFilter() {
        const artists = [...new Set(this.playlist.songs.map(song => song.artist))];
        const artistSelect = document.getElementById('artistFilter');
        artistSelect.innerHTML = '<option value="all">All Artists</option>';
        artists.forEach(artist => {
            artistSelect.innerHTML += `<option value="${artist}">${artist}</option>`;
        });
    }
    sortBy(key) {
        this.filteredSongs.sort((a, b) => {
            if (key === 'playCount') {
                return b.playCount - a.playCount;
            }
            if (typeof a[key] === 'string') {
                return a[key].localeCompare(b[key]);
            }
            return 0;
        });
        this.renderPlaylist();
    }
    playSong(song) {
        this.currentSong = song;
        song.playCount++;
        this.addToRecentlyPlayed(song);
        this.audioPlayer.src = song.audioUrl;
        this.audioPlayer.play().catch(err => console.log('Auto-play prevented:', err));
        this.updateNowPlaying(song);
        this.renderPlaylist();
    }

    togglePlay(song) {
        if (this.currentSong && this.currentSong.id === song.id && !this.audioPlayer.paused) {
            this.audioPlayer.pause();
            this.renderPlaylist();
            return;
        }
        if (this.currentSong && this.currentSong.id === song.id && this.audioPlayer.paused) {
            this.audioPlayer.play().catch(err => console.log('Auto-play prevented:', err));
            this.renderPlaylist();
            return;
        }
        this.playSong(song);
    }

    stopSong() {
        if (!this.currentSong) return;
        this.audioPlayer.pause();
        this.audioPlayer.currentTime = 0;
        this.currentSong = null;
        this.updateNowPlaying(null);
    }
    addToRecentlyPlayed(song) {
        // Remove if already exists
        const index = this.recentlyPlayed.findIndex(s => s?.id === song.id);
        if (index !== -1) {
            this.recentlyPlayed[index] = undefined;
        }
        // Shift and add new
        for (let i = 4; i > 0; i--) {
            this.recentlyPlayed[i] = this.recentlyPlayed[i - 1];
        }
        this.recentlyPlayed[0] = song;
        this.updateRecentlyPlayedUI();
    }
    toggleFavorite(songId) {
        const song = this.playlist.songs.find(s => s.id === songId);
        if (song) {
            song.favorite = !song.favorite;
            this.renderPlaylist();
        }
    }
    updateNowPlaying(song) {
        const nowPlayingDiv = document.getElementById('nowPlayingContent');
        if (!nowPlayingDiv) return;
        if (!song) {
            nowPlayingDiv.innerHTML = `
                <div class="empty-now">
                    <i class="fas fa-music"></i>
                    <p>No song selected</p>
                    <small>Click ▶ on any track</small>
                </div>
            `;
            return;
        }
        nowPlayingDiv.innerHTML = `
            <div class="now-playing-details">
                <img src="${song.coverUrl}" alt="${song.title}" class="now-cover">
                <h4 class="now-title">${song.title}</h4>
                <p class="now-info">${song.artist}</p>
                <p class="now-info">${song.album}</p>
                <p class="now-info">Duration: ${song.duration}</p>
                <div class="play-count-badge">
                    <i class="fas fa-headphones"></i> ${song.playCount} plays
                </div>
            </div>
        `;
    }
    updateRecentlyPlayedUI() {
        const recentList = document.getElementById('recentlyPlayedList');
        if (recentList) {
            const validRecent = this.recentlyPlayed.filter(s => s !== undefined);
            if (validRecent.length === 0) {
                recentList.innerHTML = '<li class="empty-recent">— No recent tracks —</li>';
                return;
            }
            recentList.innerHTML = validRecent.map(song => `
                <li onclick="window.musicPlayer.playSongFromRecent(${song.id})">
                    <i class="fas fa-play-circle"></i>
                    <div>
                        <div class="recent-song-title">${song.title}</div>
                        <div class="recent-artist">${song.artist}</div>
                    </div>
                </li>
            `).join('');
        }
    }
    playSongFromRecent(id) {
        const song = this.playlist.songs.find(s => s.id === id);
        if (song)
            this.playSong(song);
    }
    renderPlaylist() {
        const grid = document.getElementById('playlistGrid');
        if (!grid)
            return;
        if (this.filteredSongs.length === 0) {
            grid.innerHTML = '<div class="loading-spinner"><p>No songs found</p></div>';
            return;
        }
        const isPlaying = (song) => this.currentSong?.id === song.id && !this.audioPlayer.paused;

        grid.innerHTML = this.filteredSongs.map(song => `
            <div class="song-card" data-id="${song.id}">
                <img src="${song.coverUrl}" alt="${song.title}" class="cover-image">
                <div class="card-content">
                    <div class="song-title">${song.title}</div>
                    <div class="artist-name">${song.artist}</div>
                    <div class="album-name">${song.album}</div>
                    <span class="genre-badge">${song.genre}</span>
                    <div class="card-footer">
                        <span class="duration"><i class="far fa-clock"></i> ${song.duration}</span>
                        <div class="card-actions">
                            <button class="play-btn" data-id="${song.id}" aria-label="${isPlaying(song) ? 'Pause' : 'Play'}">
                                <i class="fas ${isPlaying(song) ? 'fa-pause' : 'fa-play'}"></i>
                            </button>
                            <button class="fav-btn ${song.favorite ? 'active' : ''}" data-id="${song.id}">
                                <i class="fas fa-star"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        // Attach event listeners
        document.querySelectorAll('.play-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                const song = this.filteredSongs.find(s => s.id === id);
                if (song)
                    this.playSong(song);
            });
        });
        document.querySelectorAll('.fav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                this.toggleFavorite(id);
            });
        });
    }
    updateSongCount() {
        const badge = document.getElementById('songCountBadge');
        if (badge) {
            badge.textContent = `${this.filteredSongs.length} songs`;
        }
    }
}
// Initialize App
const musicPlayer = new MusicPlayerApp();
window.musicPlayer = musicPlayer;
