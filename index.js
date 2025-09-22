document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS ---
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const particleContainer = document.getElementById('particle-container');
    const flashEffect = document.getElementById('flash-effect');
    const typingElement = document.getElementById('typing-animation');
    const nameHeading = document.getElementById('name-heading');
    const buttonsContainer = document.getElementById('buttons-container');
    const footerText = document.getElementById('footer-text');
    
    // Modal elements
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    const aboutButton = document.getElementById('about-button');
    const closeButton = document.getElementById('modal-close-button');
    const modalTextContent = document.getElementById('modal-text-content');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    let currentLanguage = 'en';

    // --- MODAL CONTENT ---
    const modalData = {
        en: {
          title: "About Embedded EG",
          content: [
            { type: 'p', text: 'Embedded EG Academy is a specialized academy for teaching children programming with true understanding, not just memorization.' },
            { type: 'p', text: 'We provide a clear, personalized learning path through a series of connected courses that guide each child step by step from beginner to advanced levels.' },
            { type: 'p', text: '🔹 What we offer:' },
            { type: 'ul', items: [
              'Practical, hands-on learning.',
              'Fun projects and real-life applications.',
              'Skills in problem-solving, logic, and creativity.',
              'An inspiring environment that makes kids love technology.',
            ]},
            { type: 'p', text: '🎯 Our vision: To build a new generation of young programmers ready to create and innovate for the future.' }
          ]
        }
    };

    // --- FUNCTIONS ---

    const createParticles = () => {
        const particleCount = 100;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            const size = `${Math.random() * 2 + 1}px`;
            particle.style.width = size;
            particle.style.height = size;
            particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
            particle.style.animationDelay = `${Math.random() * 25}s`;
            particleContainer.appendChild(particle);
        }
    };

    const typeAnimation = (element, text, speed, callback) => {
        let i = 0;
        element.innerHTML = '';
        const cursor = '<span class="ml-1 font-light cursor-blink text-blue-400/70">█</span>';
        
        const typingInterval = setInterval(() => {
            if (i < text.length) {
                element.innerHTML = text.substring(0, i + 1) + cursor;
                i++;
            } else {
                clearInterval(typingInterval);
                element.innerHTML = text; // Remove cursor after finishing
                if (callback) callback();
            }
        }, speed);
    };

    const triggerFlash = () => {
        flashEffect.classList.add('animate-flash-container');
        setTimeout(() => {
            flashEffect.classList.remove('animate-flash-container');
        }, 900);
    };

    const updateModalContent = () => {
        const data = modalData[currentLanguage];
        modalTextContent.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
        modalTitle.textContent = data.title;
        modalTitle.className = `text-xl sm:text-2xl md:text-3xl font-bold mb-4 font-montserrat text-blue-400 text-glow-soft ${currentLanguage === 'ar' ? 'text-right' : 'text-left'}`;
        
        modalBody.innerHTML = '';
        modalBody.className = `text-sm sm:text-base space-y-4 text-slate-300 ${currentLanguage === 'ar' ? 'text-right' : 'text-left'}`;

        data.content.forEach(item => {
            if (item.type === 'p') {
                const p = document.createElement('p');
                p.textContent = item.text;
                modalBody.appendChild(p);
            } else if (item.type === 'ul') {
                const ul = document.createElement('ul');
                ul.className = 'space-y-2 pt-2';
                item.items.forEach(liText => {
                    const li = document.createElement('li');
                    li.className = 'flex items-start';
                    const spanIcon = document.createElement('span');
                    spanIcon.className = `${currentLanguage === 'ar' ? 'ml-3' : 'mr-3'} mt-2 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-blue-400 shadow-lg shadow-blue-500/50`;
                    const spanText = document.createElement('span');
                    spanText.textContent = liText;
                    li.appendChild(spanIcon);
                    li.appendChild(spanText);
                    ul.appendChild(li);
                });
                modalBody.appendChild(ul);
            }
        });
    };
    
    const openModal = () => {
        currentLanguage = 'en'; // Reset to default on open
        updateModalContent();
        modalContainer.classList.remove('pointer-events-none');
        modalContainer.classList.add('opacity-100');
        modalContent.classList.add('opacity-100', 'scale-100');
    };

    const closeModal = () => {
        modalContainer.classList.add('pointer-events-none');
        modalContainer.classList.remove('opacity-100');
        modalContent.classList.remove('opacity-100', 'scale-100');
    };


    // --- INITIALIZATION & EVENT LISTENERS ---

    // 1. Create background particles
    createParticles();

    // 2. Handle Splash Screen
    setTimeout(() => {
        splashScreen.classList.add('opacity-0');
        mainContent.classList.add('animate-fade-blur-in');
        mainContent.classList.remove('opacity-0');
    }, 2000);

    setTimeout(() => {
        splashScreen.classList.add('hidden');
    }, 2500);
    
    // 3. Start main content animations after splash screen fades
    setTimeout(() => {
        typeAnimation(typingElement, "Welcome to the shark.", 100, () => {
            // Typing complete, show name
            setTimeout(() => {
                nameHeading.classList.remove('opacity-0');
                triggerFlash();
                // After name appears, show buttons
                setTimeout(() => {
                    buttonsContainer.classList.remove('opacity-0');
                    // After buttons appear, show footer
                    setTimeout(() => {
                        footerText.classList.remove('opacity-0');
                    }, 500);
                }, 900);
            }, 300);
        });
    }, 2500);

    // 4. Modal event listeners
    aboutButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            closeModal();
        }
    });
});