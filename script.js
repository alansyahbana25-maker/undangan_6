/**
 * Premium Wedding Invitation JavaScript
 * Core Logic & Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Loader ---
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    });

    // --- 2. Cover Screen Logic ---
    const cover = document.getElementById('cover');
    const btnOpen = document.getElementById('btn-open');
    const mainContent = document.getElementById('main-content');
    const navbar = document.getElementById('navbar');

    btnOpen.addEventListener('click', () => {
        cover.classList.add('slide-up');
        mainContent.classList.remove('hidden');
        navbar.classList.remove('hidden');
        
        // Music logic removed
        
        // Disable body scroll while cover is active (if needed)
        document.body.style.overflow = 'auto';
    });

    // Music control functions removed

    // --- 3. Countdown Timer ---
    const targetDate = new Date('March 30, 2026 07:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days < 10 ? '0' + days : days;
        document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown').innerHTML = "<h3>Hari Bahagia Telah Tiba!</h3>";
        }
    }

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- 4. Scroll Reveal (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 5. Scroll Progress Bar ---
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / totalHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });

    // --- 6. RSVP & Guest Book (localStorage) ---
    const rsvpForm = document.getElementById('rsvp-form');
    const wishesContainer = document.getElementById('wishes-container');

    function loadWishes() {
        const wishes = JSON.parse(localStorage.getItem('wedding_wishes')) || [];
        if (wishes.length === 0) {
            wishesContainer.innerHTML = '<div class="no-wishes">Belum ada ucapan. Jadilah yang pertama!</div>';
            return;
        }

        wishesContainer.innerHTML = wishes.reverse().map(wish => `
            <div class="wish-card">
                <h4>${wish.name}</h4>
                <span class="attendance-badge">${wish.attendance === 'yes' ? 'Hadir' : 'Tidak Hadir'}</span>
                <p>${wish.message}</p>
            </div>
        `).join('');
    }

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const attendance = document.getElementById('attendance').value;
        const message = document.getElementById('message').value;

        const newWish = { name, attendance, message, date: new Date().toISOString() };
        
        let wishes = JSON.parse(localStorage.getItem('wedding_wishes')) || [];
        wishes.push(newWish);
        localStorage.setItem('wedding_wishes', JSON.stringify(wishes));

        rsvpForm.reset();
        loadWishes();
        
        // Simple success alert (premium style)
        alert('Terima kasih atas konfirmasi dan doanya!');
    });

    loadWishes();

    // --- 7. Gallery Lightbox Removed ---

});
