(function() {
    // Page elements
    const pages = {
        home: document.getElementById('home-page'),
        login: document.getElementById('login-page'),
        dashboard: document.getElementById('dashboard-page'),
        find: document.getElementById('find-page'),
        offer: document.getElementById('offer-page')
    };

    function showPage(pageId) {
        Object.values(pages).forEach(p => p.classList.remove('active-page'));
        if (pages[pageId]) pages[pageId].classList.add('active-page');
    }

    // Attach navigation to all elements with data-page attribute (top nav + bottom nav)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page && pages[page]) showPage(page);
        });
    });

    // ----- SPECIFIC HANDLING FOR "FIND A RIDE" AND "OFFER A RIDE" BUTTONS -----
    // 1. Using IDs (most reliable)
    const findHero = document.getElementById('find-ride-hero');
    const offerHero = document.getElementById('offer-ride-hero');
    if (findHero) findHero.addEventListener('click', (e) => { e.preventDefault(); showPage('find'); });
    if (offerHero) offerHero.addEventListener('click', (e) => { e.preventDefault(); showPage('offer'); });

    // 2. Fallback: any button whose text contains "Find a Ride" or "Offer a Ride"
    document.querySelectorAll('button').forEach(btn => {
        if (btn.textContent.includes('Find a Ride') && btn.id !== 'find-ride-hero') {
            btn.addEventListener('click', (e) => { e.preventDefault(); showPage('find'); });
        }
        if (btn.textContent.includes('Offer a Ride') && btn.id !== 'offer-ride-hero') {
            btn.addEventListener('click', (e) => { e.preventDefault(); showPage('offer'); });
        }
    });

    // Additional demo interactions
    document.querySelectorAll('#find-page button').forEach(btn => {
        if (btn.textContent.includes('Join')) {
            btn.addEventListener('click', (e) => { e.preventDefault(); alert('⚡ Ride request sent! (demo)'); });
        }
    });

    const publishBtn = document.querySelector('#offer-page button.bg-green-600');
    if (publishBtn) {
        publishBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('🚗 Your ride has been published (demo).');
        });
    }

    const signupBtn = document.querySelector('#login-page button.bg-green-600');
    if (signupBtn) {
        signupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('📧 Verification email sent (demo). After verification, you will be logged in.');
            showPage('dashboard');
        });
    }

    const googleBtn = document.querySelector('#login-page button.bg-white');
    if (googleBtn && googleBtn.textContent.includes('Google')) {
        googleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Google sign-in (demo) — redirect would happen.');
            showPage('dashboard');
        });
    }

    // Start on home page
    showPage('home');
})();