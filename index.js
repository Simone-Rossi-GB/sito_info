// Portfolio JavaScript with Easter Eggs

// Projects data
let projects = [
    {
        id: 1,
        title: "Portfolio Website",
        description: "Il mio portfolio personale con tanti easter egg nascosti!",
        tech: ["HTML", "CSS", "JavaScript", "TailwindCSS", "DaisyUI"],
        link: "#"
    },
    {
        id: 2,
        title: "Progetto Esempio 1",
        description: "Una descrizione interessante del primo progetto.",
        tech: ["React", "Node.js"],
        link: "#"
    },
    {
        id: 3,
        title: "Progetto Esempio 2",
        description: "Un altro fantastico progetto da mostrare.",
        tech: ["Vue.js", "Firebase"],
        link: "#"
    }
];

// Easter Eggs counters
let clickCount = 0;
let easterEggsFound = new Set();
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    detectDevice();
    initializePortfolio();
    setupEasterEggs();
    renderProjects();
    animateOnScroll();
    setupCursorTrail();
});

// Detect device and adjust viewport
function detectDevice() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isTablet = /iPad|Android/i.test(navigator.userAgent) && window.innerWidth > 768;

    if (isMobile && !isTablet) {
        document.body.classList.add('mobile-device');
        console.log('📱 Dispositivo mobile rilevato');
    } else if (isTablet) {
        document.body.classList.add('tablet-device');
        console.log('📱 Tablet rilevato');
    } else {
        document.body.classList.add('desktop-device');
        console.log('💻 Desktop rilevato');
    }

    // Adjust initial scale for mobile
    if (isMobile && !isTablet) {
        const viewport = document.querySelector('meta[name=viewport]');
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
}

// Initialize portfolio
function initializePortfolio() {
    // Update project count
    document.getElementById('projectCount').textContent = projects.length;

    // Load saved data from localStorage
    const savedClicks = localStorage.getItem('clickCount');
    if (savedClicks) {
        clickCount = parseInt(savedClicks);
        document.getElementById('clickCount').textContent = clickCount;
    }

    const savedEggs = localStorage.getItem('easterEggsFound');
    if (savedEggs) {
        easterEggsFound = new Set(JSON.parse(savedEggs));
        updateEggCounter();
    }
}

// Setup all Easter Eggs
function setupEasterEggs() {
    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const themes = ['dark', 'light', 'cupcake', 'cyberpunk', 'retro', 'synthwave', 'halloween', 'forest', 'aqua', 'night'];
    let currentThemeIndex = 0;

    themeToggle.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        document.documentElement.setAttribute('data-theme', themes[currentThemeIndex]);

        const icon = themeToggle.querySelector('i');
        icon.className = currentThemeIndex % 2 === 0 ? 'fas fa-moon' : 'fas fa-sun';

        showToast(`Tema: ${themes[currentThemeIndex]}! 🎨`);

        if (currentThemeIndex >= 5 && !easterEggsFound.has('theme')) {
            easterEggsFound.add('theme');
            saveEasterEggs();
            showToast('Easter Egg trovato! 🎉 Hai scoperto tutti i temi!', 'success');
        }
    });

    // Secret Sound Button
    const secretSound = document.getElementById('secretSound');
    const sounds = ['🎵', '🎶', '🎸', '🎹', '🥁', '🎺', '🎷'];
    let soundIndex = 0;

    secretSound.addEventListener('click', () => {
        const audio = document.getElementById('easterEggSound');
        audio.currentTime = 0;
        audio.play();

        secretSound.querySelector('i').className = `fas fa-${['music', 'guitar', 'drum'][Math.floor(Math.random() * 3)]}`;

        soundIndex++;
        if (soundIndex >= 10 && !easterEggsFound.has('sound')) {
            easterEggsFound.add('sound');
            saveEasterEggs();
            createConfetti();
            showToast('Easter Egg trovato! 🎵 Sei un amante della musica!', 'success');
        }
    });

    // Geolocation Button
    const locationBtn = document.getElementById('locationBtn');
    locationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            locationBtn.classList.add('loading');
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    locationBtn.classList.remove('loading');
                    const { latitude, longitude } = position.coords;
                    showToast(`📍 Sei qui: ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`);

                    if (!easterEggsFound.has('location')) {
                        easterEggsFound.add('location');
                        saveEasterEggs();
                        showToast('Easter Egg trovato! 🗺️ Ti ho trovato!', 'success');
                    }
                },
                () => {
                    locationBtn.classList.remove('loading');
                    showToast('Non riesco a trovarti! 🤔', 'error');
                }
            );
        } else {
            showToast('Geolocalizzazione non supportata! 😢', 'error');
        }
    });

    // Click Counter Stat
    const clickStat = document.getElementById('clickStat');
    clickStat.addEventListener('click', () => {
        clickCount++;
        document.getElementById('clickCount').textContent = clickCount;
        localStorage.setItem('clickCount', clickCount);

        clickStat.classList.add('shake');
        setTimeout(() => clickStat.classList.remove('shake'), 500);

        if (clickCount === 10) {
            showToast('10 clicks! Continua! 🎯');
        } else if (clickCount === 50) {
            showToast('50 clicks! Sei determinato! 💪');
        } else if (clickCount === 100 && !easterEggsFound.has('clicks')) {
            easterEggsFound.add('clicks');
            saveEasterEggs();
            createConfetti();
            showToast('Easter Egg trovato! 💯 100 CLICKS!!!', 'success');
        }
    });

    // Konami Code
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        if (konamiCode.length > konamiPattern.length) {
            konamiCode.shift();
        }

        if (JSON.stringify(konamiCode) === JSON.stringify(konamiPattern)) {
            if (!easterEggsFound.has('konami')) {
                easterEggsFound.add('konami');
                saveEasterEggs();
                activateMatrixMode();
                showToast('🎮 KONAMI CODE ACTIVATED! 🎮', 'success');
            }
        }
    });

    // Secret Emoji Button
    const secretEmoji = document.getElementById('secretEmoji');
    const emojis = ['🎮', '🚀', '🦄', '🌈', '⚡', '🔥', '💎', '🎯', '🎪'];
    let emojiIndex = 0;

    secretEmoji.addEventListener('click', () => {
        emojiIndex = (emojiIndex + 1) % emojis.length;
        secretEmoji.querySelector('span').textContent = emojis[emojiIndex];
        secretEmoji.classList.add('spin');
        setTimeout(() => secretEmoji.classList.remove('spin'), 1000);

        if (emojiIndex === emojis.length - 1 && !easterEggsFound.has('emoji')) {
            easterEggsFound.add('emoji');
            saveEasterEggs();
            showToast('Easter Egg trovato! 🎯 Hai visto tutti gli emoji!', 'success');
        }
    });

    // Year Click
    const yearClick = document.getElementById('yearClick');
    let yearClicks = 0;
    yearClick.addEventListener('click', () => {
        yearClicks++;
        const years = ['2024', '2025', '1999', '2077', '3000', '1984'];
        yearClick.textContent = `© ${years[yearClicks % years.length]}`;

        if (yearClicks >= 6 && !easterEggsFound.has('time-traveler')) {
            easterEggsFound.add('time-traveler');
            saveEasterEggs();
            showToast('Easter Egg trovato! ⏰ Time Traveler!', 'success');
        }
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get('name') || 'Anonimo';
        const email = formData.get('email');
        const message = formData.get('message');

        // Send email using FormSubmit service
        try {
            const response = await fetch('https://formsubmit.co/ajax/simone.rossi0407@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message,
                    _subject: `Nuovo messaggio dal portfolio da ${name}`,
                    _template: 'table'
                })
            });

            if (response.ok) {
                showToast('Messaggio inviato con successo! 📧', 'success');
                contactForm.reset();

                if (!easterEggsFound.has('contact')) {
                    easterEggsFound.add('contact');
                    saveEasterEggs();
                }
            } else {
                throw new Error('Errore invio');
            }
        } catch (error) {
            showToast('Errore nell\'invio. Riprova! ❌', 'error');
        }
    });

    // Auth Form for adding projects
    const authForm = document.getElementById('authForm');
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('authUsername').value;
        const password = document.getElementById('authPassword').value;

        // Check credentials
        if (username === 'simox' && password === 'Simone07@10') {
            // Authentication successful
            document.getElementById('authSection').classList.add('hidden');
            document.getElementById('projectFormSection').classList.remove('hidden');
            showToast('Autenticato con successo! ✅', 'success');
        } else {
            // Authentication failed
            showToast('Credenziali errate! ❌', 'error');
            document.getElementById('authUsername').value = '';
            document.getElementById('authPassword').value = '';
        }
    });

    // Add Project Button
    const addProjectBtn = document.getElementById('addProjectBtn');
    addProjectBtn.addEventListener('click', () => {
        // Reset modal to auth section
        document.getElementById('authSection').classList.remove('hidden');
        document.getElementById('projectFormSection').classList.add('hidden');
        document.getElementById('authForm').reset();
        document.getElementById('addProjectModal').showModal();
    });

    // New Project Form
    const newProjectForm = document.getElementById('newProjectForm');
    newProjectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const newProject = {
            id: projects.length + 1,
            title: formData.get('title'),
            description: formData.get('description'),
            tech: formData.get('tech').split(',').map(t => t.trim()),
            link: formData.get('link') || '#'
        };

        projects.push(newProject);
        renderProjects();
        document.getElementById('projectCount').textContent = projects.length;
        document.getElementById('addProjectModal').close();
        newProjectForm.reset();

        showToast(`Progetto "${newProject.title}" aggiunto! 🎉`, 'success');

        if (projects.length >= 5 && !easterEggsFound.has('projects')) {
            easterEggsFound.add('projects');
            saveEasterEggs();
            showToast('Easter Egg trovato! 🚀 5 progetti creati!', 'success');
        }
    });
}

// Render Projects
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = '';

    projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'card bg-base-100 shadow-xl project-card';
        projectCard.style.animationDelay = `${index * 0.1}s`;

        projectCard.innerHTML = `
            <div class="card-body">
                <h3 class="card-title">${project.title}</h3>
                <p>${project.description}</p>
                <div class="flex flex-wrap gap-2 mt-2">
                    ${project.tech.map(tech => `<span class="badge badge-primary">${tech}</span>`).join('')}
                </div>
                <div class="card-actions justify-end mt-4">
                    ${project.link !== '#' ? `<a href="${project.link}" target="_blank" class="btn btn-primary btn-sm">Vedi Progetto</a>` : ''}
                    <button class="btn btn-ghost btn-sm" onclick="deleteProject(${project.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });
}

// Delete Project
function deleteProject(id) {
    projects = projects.filter(p => p.id !== id);
    renderProjects();
    document.getElementById('projectCount').textContent = projects.length;
    showToast('Progetto eliminato! 🗑️');
}

// Toast Notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} custom-toast`;
    toast.innerHTML = `
        <span class="text-sm">${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Confetti Effect
function createConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';

            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

// Matrix Mode
function activateMatrixMode() {
    const matrix = document.createElement('canvas');
    matrix.className = 'matrix-rain';
    document.body.appendChild(matrix);

    const ctx = matrix.getContext('2d');
    matrix.width = window.innerWidth;
    matrix.height = window.innerHeight;

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const fontSize = 16;
    const columns = matrix.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    let frame = 0;
    const maxFrames = 300;

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, matrix.width, matrix.height);

        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > matrix.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }

        frame++;
        if (frame < maxFrames) {
            requestAnimationFrame(draw);
        } else {
            matrix.remove();
        }
    }

    draw();
}

// Cursor Trail
function setupCursorTrail() {
    let lastTrail = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrail > 50) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            document.body.appendChild(trail);

            setTimeout(() => trail.remove(), 1000);
            lastTrail = now;
        }
    });
}

// Animate on Scroll
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('floating');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
}

// Save Easter Eggs
function saveEasterEggs() {
    localStorage.setItem('easterEggsFound', JSON.stringify([...easterEggsFound]));
    updateEggCounter();
}

// Update Egg Counter
function updateEggCounter() {
    const total = 10; // Total number of easter eggs
    const found = easterEggsFound.size;
    document.getElementById('eggCounter').textContent = `${found}/${total}`;

    if (found === total && !easterEggsFound.has('master')) {
        easterEggsFound.add('master');
        setTimeout(() => {
            showToast('🏆 MASTER EASTER EGG HUNTER! 🏆 Hai trovato tutto!', 'success');
            createConfetti();
            document.body.classList.add('rainbow');
            setTimeout(() => document.body.classList.remove('rainbow'), 5000);
        }, 500);
    }
}

// Secret: Triple Click anywhere
let clickTimer = null;
let clickCounter = 0;
document.addEventListener('click', (e) => {
    clickCounter++;

    if (clickCounter === 1) {
        clickTimer = setTimeout(() => {
            clickCounter = 0;
        }, 400);
    } else if (clickCounter === 3) {
        clearTimeout(clickTimer);
        clickCounter = 0;

        if (Math.random() > 0.7) {
            showToast(['💫', '✨', '🌟', '⭐', '🎊'][Math.floor(Math.random() * 5)]);
        }
    }
});

console.log('Happy developing ✨');
console.log('Psst... Prova il Konami Code: ↑↑↓↓←→←→BA');
console.log('Easter Eggs nascosti: ' + easterEggsFound.size + '/10');
