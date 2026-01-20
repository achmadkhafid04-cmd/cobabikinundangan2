document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('overlay');
    const mainContent = document.getElementById('main-content');
    const openBtn = document.getElementById('open-btn');
    const musicIcon = document.getElementById('music-control');
    
    // --- 1. Logic Buka Undangan ---
    openBtn.addEventListener('click', () => {
        // Efek Fade Out Overlay
        overlay.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        overlay.style.opacity = '0';
        overlay.style.transform = 'translateY(-50px)';
        
        // Tampilkan Konten Utama
        setTimeout(() => {
            overlay.style.display = 'none';
            mainContent.style.display = 'block';
            mainContent.style.animation = 'fadeInUp 1s forwards';
            
            // Opsional: Putar Musik di sini
            // document.getElementById('bg-music').play();
        }, 800);
    });

    // --- 2. Countdown Timer ---
    // Set Tanggal: 15 Januari 2026, Jam 08:00
    const targetDate = new Date('January 15, 2026 08:00:00').getTime();

    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('countdown-box').innerHTML = "<p>Alhamdulillah, Acara Telah Dilaksanakan</p>";
            return;
        }

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        // Update DOM
        document.getElementById('days').innerText = d;
        document.getElementById('hours').innerText = h;
        document.getElementById('minutes').innerText = m;
        document.getElementById('seconds').innerText = s;
    }, 1000);

    // --- 3. Music Toggle (Visual Only) ---
    let isPlaying = true;
    musicIcon.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if(isPlaying) {
            musicIcon.style.animation = 'spin 4s linear infinite';
            musicIcon.innerHTML = '<i class="fas fa-compact-disc"></i>';
        } else {
            musicIcon.style.animation = 'none';
            musicIcon.innerHTML = '<i class="fas fa-pause"></i>';
        }
    });
});