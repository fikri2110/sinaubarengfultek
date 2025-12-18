// Schedule data
const scheduleData = [
    {
        date: "25 JANUARI",
        materials: [
            {title: "Pengenalan Komunitas", desc: "Sesi perkenalan dan penjelasan program pembelajaran"},
            {title: "Struktur Organisasi", desc: "Pembentukan struktur dan pembagian peran dalam komunitas"},
            {title: "Roadmap 2026", desc: "Penjelasan detail rencana pembelajaran selama tahun 2026"}
        ],
        month: "JANUARI"
    },
    {
        date: "29 MARET",
        materials: [
            {title: "Basic Industrial Instrumentation", desc: "Pengantar instrumentasi industri"},
            {title: "Basic Fulmatic 7", desc: "Dasar-dasar sistem Fulmatic 7"},
            {title: "Basic Scada Wintr", desc: "Pengenalan SCADA Wintr"}
        ],
        month: "MARET"
    },
    {
        date: "26 APRIL",
        materials: [
            {title: "Basic Pressure Measurement", desc: "Dasar pengukuran tekanan"},
            {title: "Basic Python", desc: "Pengenalan pemrograman Python"},
            {title: "Python Advanced", desc: "Konsep lanjutan Python"}
        ],
        month: "APRIL"
    },
    {
        date: "31 MEI",
        materials: [
            {title: "Basic Temperature Measurement", desc: "Dasar pengukuran suhu"},
            {title: "Basic Java", desc: "Pengenalan pemrograman Java"},
            {title: "Java Advanced", desc: "Konsep lanjutan Java"}
        ],
        month: "MEI"
    },
    {
        date: "28 JUNI",
        materials: [
            {title: "Basic Level Measurement", desc: "Dasar pengukuran level"},
            {title: "Wintr SCADA Report Notification", desc: "Notifikasi laporan SCADA Wintr"},
            {title: "Wintr SCADA Client Server", desc: "Arsitektur client-server SCADA Wintr"}
        ],
        month: "JUNI"
    },
    {
        date: "26 JULI",
        materials: [
            {title: "Basic Flow Measurement", desc: "Dasar pengukuran aliran"},
            {title: "Basic PCB Design", desc: "Pengantar desain PCB"},
            {title: "PCB Design Advanced", desc: "Desain PCB tingkat lanjut"}
        ],
        month: "JULI"
    },
    {
        date: "30 AGUSTUS",
        materials: [
            {title: "Basic Control Valve", desc: "Pengantar valve kontrol"},
            {title: "PID Control 1", desc: "Dasar kontrol PID bagian 1"},
            {title: "PID Control 2", desc: "Dasar kontrol PID bagian 2"}
        ],
        month: "AGUSTUS"
    },
    {
        date: "27 SEPTEMBER",
        materials: [
            {title: "MQTT", desc: "Protokol MQTT untuk IoT"},
            {title: "OPC DA", desc: "OPC Data Access"},
            {title: "OPC UA", desc: "OPC Unified Architecture"}
        ],
        month: "SEPTEMBER"
    },
    {
        date: "25 OKTOBER",
        materials: [
            {title: "Router Mikrotik", desc: "Dasar konfigurasi Mikrotik"},
            {title: "Router Mikrotik 2", desc: "Konfigurasi lanjutan Mikrotik"},
            {title: "Router Mikrotik 3", desc: "Optimisasi jaringan Mikrotik"}
        ],
        month: "OKTOBER"
    },
    {
        date: "29 NOVEMBER",
        materials: [
            {title: "Basic Ethical Hacking", desc: "Pengantar ethical hacking"},
            {title: "Kali Linux 1", desc: "Pengenalan Kali Linux"},
            {title: "Kali Linux 2", desc: "Tools Kali Linux untuk pengujian keamanan"}
        ],
        month: "NOVEMBER"
    },
    {
        date: "27 DESEMBER",
        materials: [
            {title: "PLTS", desc: "Pembangkit Listrik Tenaga Surya"},
            {title: "Aquaponic", desc: "Sistem akuaponik modern"},
            {title: "Integrated Farming", desc: "Pertanian terintegrasi"}
        ],
        month: "DESEMBER"
    }
];

// Slideshow variables
let slideIndex = 1;
let slideshowInterval;
let isPlaying = true;
let currentAnimation = 'fade';
const slideDuration = 5000; // 5 seconds

// Animation types with directions
const animations = [
    { id: 'fade', name: 'Fade', hasDirection: false },
    { id: 'slide-left', name: 'Slide Kiri', hasDirection: true },
    { id: 'slide-right', name: 'Slide Kanan', hasDirection: true },
    { id: 'slide-up', name: 'Slide Atas', hasDirection: true },
    { id: 'slide-down', name: 'Slide Bawah', hasDirection: true },
    { id: 'zoom', name: 'Zoom', hasDirection: false },
    { id: 'flip', name: 'Flip', hasDirection: false },
    { id: 'kenburns', name: 'Ken Burns', hasDirection: false },
    { id: 'crossfade-blur', name: 'Blur Fade', hasDirection: false }
];

// Function to generate schedule cards in a grid layout
function generateScheduleCards() {
    const container = document.getElementById('schedule-container');
    
    // Reset container
    container.innerHTML = '';
    
    // Generate cards in rows of 3 (or 2 or 1 depending on screen size via Bootstrap)
    scheduleData.forEach(schedule => {
        // Create schedule card
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 col-sm-12 mb-4';
        
        col.innerHTML = `
            <div class="card schedule-card shadow-sm h-100">
                <div class="schedule-date">
                    ${schedule.date}
                    <div class="small mt-1" style="opacity: 0.9;">${schedule.month} 2026</div>
                </div>
                <div class="schedule-body">
                    ${schedule.materials.map((material, index) => `
                        <div class="material-item">
                            <div class="material-title">
                                <span class="badge bg-secondary me-2">${index + 1}</span>
                                ${material.title}
                            </div>
                            <div class="material-desc">${material.desc}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// Slideshow Functions - Updated for Smooth Transitions
function showSlides(n, direction = 'next') {
    const slides = document.getElementsByClassName("slides");
    const dots = document.getElementsByClassName("dot");
    
    // Reset progress bars
    document.querySelectorAll('.dot.active::after').forEach(dot => {
        dot.style.transition = 'none';
        dot.style.left = '-100%';
        setTimeout(() => {
            dot.style.transition = 'left 4s linear';
        }, 10);
    });
    
    if (n > slides.length) {
        slideIndex = 1;
    }
    
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    // Remove active class from current slide with smooth transition
    const currentActive = document.querySelector('.slides.active');
    if (currentActive) {
        currentActive.classList.remove('active');
        currentActive.classList.add('fade-out');
        
        // Remove animation classes
        currentActive.classList.remove('fade-animation', 'slide-animation', 'zoom-animation', 
                                     'flip-animation', 'kenburns-animation', 'crossfade-blur',
                                     'slide-left', 'slide-right', 'slide-up', 'slide-down');
        
        // Add exit animation based on current animation type
        if (currentAnimation === 'slide-left') {
            currentActive.style.transform = 'translateX(-100%)';
        } else if (currentAnimation === 'slide-right') {
            currentActive.style.transform = 'translateX(100%)';
        } else if (currentAnimation === 'slide-up') {
            currentActive.style.transform = 'translateY(-100%)';
        } else if (currentAnimation === 'slide-down') {
            currentActive.style.transform = 'translateY(100%)';
        }
        
        setTimeout(() => {
            currentActive.classList.remove('fade-out');
            currentActive.style.transform = '';
        }, 1200);
    }
    
    // Remove active class from all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    // Add animation class to new slide
    const nextSlide = slides[slideIndex - 1];
    nextSlide.classList.add('active');
    
    // Apply selected animation
    nextSlide.classList.add(currentAnimation);
    if (currentAnimation.includes('slide-')) {
        // Reset position for slide animations
        if (currentAnimation === 'slide-left') {
            nextSlide.style.transform = 'translateX(100%)';
        } else if (currentAnimation === 'slide-right') {
            nextSlide.style.transform = 'translateX(-100%)';
        } else if (currentAnimation === 'slide-up') {
            nextSlide.style.transform = 'translateY(100%)';
        } else if (currentAnimation === 'slide-down') {
            nextSlide.style.transform = 'translateY(-100%)';
        }
        
        // Trigger reflow to ensure transition
        void nextSlide.offsetWidth;
        
        // Animate to final position
        nextSlide.style.transform = 'translateX(0) translateY(0)';
    }
    
    // Show current slide and activate corresponding dot
    dots[slideIndex - 1].className += " active";
    
    // Update progress bar animation
    updateProgressBar();
}

function changeSlide(n) {
    const direction = n > 0 ? 'next' : 'prev';
    showSlides(slideIndex += n, direction);
    resetSlideshowTimer();
}
function currentSlide(n) {
    const direction = n > slideIndex ? 'next' : 'prev';
    showSlides(slideIndex = n, direction);
    resetSlideshowTimer();
}

function startSlideshow() {
    slideshowInterval = setInterval(() => {
        slideIndex++;
        showSlides(slideIndex);
    }, slideDuration);
    isPlaying = true;
    document.getElementById('playPauseIcon').className = 'fas fa-pause';
    document.getElementById('playPauseBtn').classList.remove('paused');
}

function stopSlideshow() {
    clearInterval(slideshowInterval);
    isPlaying = false;
    document.getElementById('playPauseIcon').className = 'fas fa-play';
    document.getElementById('playPauseBtn').classList.add('paused');
}

function toggleSlideshow() {
    if (isPlaying) {
        stopSlideshow();
    } else {
        startSlideshow();
    }
}


function resetSlideshowTimer() {
    if (isPlaying) {
        clearInterval(slideshowInterval);
        startSlideshow();
    }
}

function updateProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.transition = `width ${slideDuration}ms linear`;
        progressBar.style.width = '0%';
        
        // Trigger reflow
        void progressBar.offsetWidth;
        
        progressBar.style.width = '100%';
    }
}
// Animation Selection Functions
function toggleAnimationSelector() {
    const selector = document.getElementById('animationSelector');
    selector.classList.toggle('show');
}
function changeAnimation(animationId) {
    currentAnimation = animationId;
    
    // Update active button in selector
    document.querySelectorAll('.animation-option').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.animation === animationId) {
            btn.classList.add('active');
        }
    });
    
    // Update current slide with new animation
    const currentSlide = document.querySelector('.slides.active');
    if (currentSlide) {
        // Remove all animation classes
        currentSlide.classList.remove('fade-animation', 'slide-animation', 'zoom-animation', 
                                     'flip-animation', 'kenburns-animation', 'crossfade-blur',
                                     'slide-left', 'slide-right', 'slide-up', 'slide-down');
        
        // Add new animation class
        currentSlide.classList.add(animationId);
    }
    
    // Close selector
    document.getElementById('animationSelector').classList.remove('show');
    
    // Show notification
    const animationName = animations.find(a => a.id === animationId)?.name || animationId;
    showNotification(`Animasi diubah ke: ${animationName}`);
}
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.slideshow-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'slideshow-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2s;
        animation-fill-mode: forwards;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
    `;
    
    document.body.appendChild(notification);
    
    // Remove after animation
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 2300);
}


// Lightbox Functions
function openLightbox(imageSrc, caption) {
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    lightboxImage.src = imageSrc;
    lightboxCaption.innerHTML = caption;
    lightboxModal.style.display = "block";
}

function closeLightbox() {
    document.getElementById('lightboxModal').style.display = "none";
}

// Image fallback function
function handleImageError(img) {
    console.log(`Gambar tidak ditemukan: ${img.src}`);
    img.onerror = null;
    
    // Use placeholder images if local images not found
    const placeholders = [
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1534665482403-a909d0d97c67?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ];
    
    // Determine which placeholder to use based on image class or position
    if (img.classList.contains('slideshow-img')) {
        const slides = document.querySelectorAll('.slideshow-img');
        const index = Array.from(slides).indexOf(img);
        img.src = placeholders[index] || placeholders[0];
    } else if (img.parentElement.classList.contains('gallery-thumbnail')) {
        img.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
    }
    
    return true;
}

// Function to add error handlers to all images
function setupImageErrorHandlers() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            handleImageError(this);
        };
    });
}

// ==============================================
// TELEGRAM FORM FUNCTIONS - DITAMBAHKAN DI SINI
// ==============================================

// Updated Telegram Form Handler with Email Sending
async function handleTelegramFormSubmit(event) {
    event.preventDefault();
    
    // Disable submit button
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Mengirim...';
    submitBtn.disabled = true;
    
    // Get form values
    const formData = {
        nama: document.getElementById('nama').value.trim(),
        alamat: document.getElementById('alamat').value.trim(),
        username: document.getElementById('username').value.trim(),
        noHp: document.getElementById('noHp').value.trim(),
        email: document.getElementById('emailTelegram').value.trim(),
        status: document.getElementById('status').value,
        motivasi: document.getElementById('motivasi').value.trim()
    };
    
    // Validate form
    if (!formData.nama || !formData.alamat || !formData.username || 
        !formData.noHp || !formData.email || !formData.status) {
        alert('Harap lengkapi semua field yang wajib diisi!');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Format email tidak valid!');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    // Validate phone number
    const phoneRegex = /^[0-9]{10,13}$/;
    const cleanPhone = formData.noHp.replace(/\D/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        alert('Nomor HP harus terdiri dari 10-13 digit angka!');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    // ==============================================
    // BAGIAN PENTING: KIRIM EMAIL KE ADMIN
    // ==============================================
    
    // Format email body
    const emailSubject = `[PENDAFTARAN TELEGRAM] ${formData.nama} - ${formData.username}`;
    const emailBody = `
Yth. Admin BELAJAR BARENG SINAU 2026,

Berikut adalah data pendaftaran anggota baru untuk grup Telegram:

📋 DATA PENDAFTARAN:
────────────────────
👤 Nama Lengkap: ${formData.nama}
📍 Alamat: ${formData.alamat}
📱 Username Telegram: @${formData.username}
📞 No. Handphone: ${formData.noHp}
📧 Email: ${formData.email}
🏷️ Status: ${formData.status}
💭 Motivasi Bergabung: ${formData.motivasi || 'Tidak diisi'}

⏰ Waktu Pendaftaran: ${new Date().toLocaleString('id-ID')}
🌐 Dikirim dari: Website BELAJAR BARENG SINAU 2026

────────────────────
TINDAK LANJUT:
1. Verifikasi data di atas
2. Jika valid, kirim link invite Telegram ke @${formData.username}
3. Jika ada pertanyaan, hubungi ${formData.noHp} atau ${formData.email}

Salam,
Sistem Pendaftaran Otomatis
BELAJAR BARENG SINAU 2026
    `;
    
    // Encode untuk mailto link
    const encodedSubject = encodeURIComponent(emailSubject);
    const encodedBody = encodeURIComponent(emailBody);
    
    // Email admin
    const adminEmail = 'info.kebun.sinau@gmail.com';
    
    // Create mailto link
    const mailtoLink = `mailto:${adminEmail}?subject=${encodedSubject}&body=${encodedBody}`;
    
    try {
        // Buka email client dengan data yang sudah terisi
        window.location.href = mailtoLink;
        
        // Show success modal
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();
        
        // Log data ke console untuk debugging
        console.log('📧 Email Data Siap Dikirim:');
        console.log('To:', adminEmail);
        console.log('Subject:', emailSubject);
        console.log('Body:', emailBody);
        console.log('Form Data:', formData);
        
        // Reset form setelah 2 detik
        setTimeout(() => {
            document.getElementById('telegramForm').reset();
            
            // Remove validation classes
            document.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
                el.classList.remove('is-valid', 'is-invalid');
            });
        }, 2000);
        
    } catch (error) {
        console.error('Error saat membuka email client:', error);
        alert('Terjadi kesalahan saat membuka email client. Silakan salin data secara manual.');
        
        // Tampilkan data untuk disalin manual
        const manualData = `
Silakan salin data berikut dan kirim ke: ${adminEmail}

Subjek: ${emailSubject}

Isi Email:
${emailBody}
        `;
        
        prompt('Salin data berikut untuk dikirim manual:', manualData);
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Function to copy email address
function copyEmail() {
    const email = 'info.kebun.sinau@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
        showNotification('Email berhasil disalin ke clipboard!');
    }).catch(err => {
        console.error('Gagal menyalin email:', err);
    });
}

// ==============================================
// END OF TELEGRAM FORM FUNCTIONS
// ==============================================

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    generateScheduleCards();
    
    // Initialize slideshow with smooth transitions
    setTimeout(() => {
        showSlides(slideIndex);
        startSlideshow();
    }, 100);
    
    // Create progress bar
    const slideshowContainer = document.querySelector('.slideshow-container');
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    slideshowContainer.appendChild(progressBar);
    
    // Create animation selector
    const slideshowControls = document.querySelector('.slideshow-controls');
    const animationBtn = document.createElement('button');
    animationBtn.className = 'animation-btn';
    animationBtn.innerHTML = '<i class="fas fa-magic"></i>';
    animationBtn.onclick = toggleAnimationSelector;
    slideshowControls.appendChild(animationBtn);
    
    // Create animation selector dropdown
    const animationSelector = document.createElement('div');
    animationSelector.id = 'animationSelector';
    animationSelector.className = 'animation-selector';
    animationSelector.innerHTML = `
        <h4>Pilih Animasi</h4>
        <div class="animation-options">
            ${animations.map(anim => `
                <button class="animation-option ${anim.id === currentAnimation ? 'active' : ''}" 
                        data-animation="${anim.id}"
                        onclick="changeAnimation('${anim.id}')">
                    ${anim.name}
                </button>
            `).join('')}
        </div>
    `;
    slideshowContainer.appendChild(animationSelector);
    
    // Update play/pause button ID
    const playPauseBtn = document.querySelector('.play-pause-btn');
    playPauseBtn.id = 'playPauseBtn';
    const playPauseIcon = document.querySelector('#playPauseIcon');
    
    // Setup image error handlers
    setupImageErrorHandlers();
    
    // ==============================================
    // INITIALIZE TELEGRAM FORM - DITAMBAHKAN DI SINI
    // ==============================================
    
    // Initialize Telegram form
    const telegramForm = document.getElementById('telegramForm');
    if (telegramForm) {
        telegramForm.addEventListener('submit', handleTelegramFormSubmit);
        
        // Add animation class to form
        telegramForm.classList.add('form-animation');
    }
    
    // Add click event to copy email button
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyEmail);
    }
    
    // Phone number input formatting
    const phoneInput = document.getElementById('noHp');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 13) {
                value = value.substring(0, 13);
            }
            e.target.value = value;
        });
    }
    
    // Username formatting (remove @ if user types it)
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.addEventListener('input', function(e) {
            let value = e.target.value.replace('@', '');
            e.target.value = value;
        });
    }
    
    // Add real-time validation indicators
    const formInputs = telegramForm ? telegramForm.querySelectorAll('input, textarea, select') : [];
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    });
    
    // ==============================================
    // END OF TELEGRAM FORM INITIALIZATION
    // ==============================================
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Form submission handling (contact form)
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (name && email && subject && message) {
            alert('Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda segera.');
            this.reset();
        } else {
            alert('Harap lengkapi semua bidang formulir.');
        }
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white', 'shadow-sm');
        } else {
            navbar.classList.remove('bg-white', 'shadow-sm');
        }
        
        // Update active nav link based on scroll position
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Close lightbox when clicking outside the image
    window.addEventListener('click', function(event) {
        const lightboxModal = document.getElementById('lightboxModal');
        const animationSelector = document.getElementById('animationSelector');
        
        if (event.target === lightboxModal) {
            closeLightbox();
        }
        
        // Close animation selector if clicking outside
        if (animationSelector && !animationSelector.contains(event.target) && 
            !event.target.closest('.animation-btn')) {
            animationSelector.classList.remove('show');
        }
    });
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeLightbox();
            document.getElementById('animationSelector').classList.remove('show');
        }
    });
    
    // Pause slideshow when hovering over it
    slideshowContainer.addEventListener('mouseenter', function() {
        if (isPlaying) {
            stopSlideshow();
        }
    });
    
    slideshowContainer.addEventListener('mouseleave', function() {
        if (!isPlaying) {
            startSlideshow();
        }
    });
    
    // Add keyboard navigation for slideshow
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (event.key === 'ArrowRight') {
            changeSlide(1);
        } else if (event.key === ' ') {
            event.preventDefault();
            toggleSlideshow();
        }
    });
    
    // Add CSS for notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
        
        .play-pause-btn.paused {
            animation: pulse 2s infinite;
        }
    `;
    document.head.appendChild(style);
    
    // Add animation to schedule cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all schedule cards
    document.querySelectorAll('.schedule-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    generateScheduleCards();
    
    // Initialize slideshow with smooth transitions
    setTimeout(() => {
        showSlides(slideIndex);
        startSlideshow();
    }, 100);
    
    // Create progress bar
    const slideshowContainer = document.querySelector('.slideshow-container');
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    slideshowContainer.appendChild(progressBar);
    
    // Create animation selector
    const slideshowControls = document.querySelector('.slideshow-controls');
    const animationBtn = document.createElement('button');
    animationBtn.className = 'animation-btn';
    animationBtn.innerHTML = '<i class="fas fa-magic"></i>';
    animationBtn.onclick = toggleAnimationSelector;
    slideshowControls.appendChild(animationBtn);
    
    // Create animation selector dropdown
    const animationSelector = document.createElement('div');
    animationSelector.id = 'animationSelector';
    animationSelector.className = 'animation-selector';
    animationSelector.innerHTML = `
        <h4>Pilih Animasi</h4>
        <div class="animation-options">
            ${animations.map(anim => `
                <button class="animation-option ${anim.id === currentAnimation ? 'active' : ''}" 
                        data-animation="${anim.id}"
                        onclick="changeAnimation('${anim.id}')">
                    ${anim.name}
                </button>
            `).join('')}
        </div>
    `;
    slideshowContainer.appendChild(animationSelector);
    
    // Update play/pause button ID
    const playPauseBtn = document.querySelector('.play-pause-btn');
    playPauseBtn.id = 'playPauseBtn';
    const playPauseIcon = document.querySelector('#playPauseIcon');
    
    // Setup image error handlers
    setupImageErrorHandlers();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Form submission handling
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (name && email && subject && message) {
            alert('Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda segera.');
            this.reset();
        } else {
            alert('Harap lengkapi semua bidang formulir.');
        }
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white', 'shadow-sm');
        } else {
            navbar.classList.remove('bg-white', 'shadow-sm');
        }
        
        // Update active nav link based on scroll position
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Close lightbox when clicking outside the image
    window.addEventListener('click', function(event) {
        const lightboxModal = document.getElementById('lightboxModal');
        const animationSelector = document.getElementById('animationSelector');
        
        if (event.target === lightboxModal) {
            closeLightbox();
        }
        
        // Close animation selector if clicking outside
        if (animationSelector && !animationSelector.contains(event.target) && 
            !event.target.closest('.animation-btn')) {
            animationSelector.classList.remove('show');
        }
    });
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeLightbox();
            document.getElementById('animationSelector').classList.remove('show');
        }
    });
    
    // Pause slideshow when hovering over it
    slideshowContainer.addEventListener('mouseenter', function() {
        if (isPlaying) {
            stopSlideshow();
        }
    });
    
    slideshowContainer.addEventListener('mouseleave', function() {
        if (!isPlaying) {
            startSlideshow();
        }
    });
    
    // Add keyboard navigation for slideshow
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (event.key === 'ArrowRight') {
            changeSlide(1);
        } else if (event.key === ' ') {
            event.preventDefault();
            toggleSlideshow();
        }
    });
    
    // Add CSS for notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
        
        .play-pause-btn.paused {
            animation: pulse 2s infinite;
        }
    `;
    document.head.appendChild(style);
    
    // Add animation to schedule cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all schedule cards
    document.querySelectorAll('.schedule-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
});