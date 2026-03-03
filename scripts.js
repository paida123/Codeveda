const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if(window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const indicators = document.querySelectorAll('.indicator');
const cards = document.querySelectorAll('.property-card');

let currentIndex = 0;
const totalSlides = cards.length;

function updateCarousel() {
    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentIndex = index;
        updateCarousel();
    });
});

let autoSlide = setInterval(nextSlide, 3000);

const carouselContainer = document.querySelector('.carousel-container');
carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(autoSlide);
});

carouselContainer.addEventListener('mouseleave', () => {
    autoSlide = setInterval(nextSlide, 5000);
});

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        reason: document.getElementById('reason').value,
        source: document.getElementById('source').value,
        message: document.getElementById('message').value
    };
    
    if(!formData.name || !formData.email || !formData.phone || !formData.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(formData.phone)) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    alert(`Thank you, ${formData.name}! Your inquiry has been submitted successfully. We'll get back to you within 24 hours.`);
    
    console.log('Form submitted:', formData);
    
    contactForm.reset();
});

const scheduleBtn = document.getElementById('scheduleBtn');
const scheduleModal = document.getElementById('scheduleModal');
const modalClose = document.querySelector('.modal-close');
const scheduleForm = document.getElementById('scheduleForm');

scheduleBtn.addEventListener('click', () => {
    scheduleModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

modalClose.addEventListener('click', () => {
    scheduleModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

scheduleModal.addEventListener('click', (e) => {
    if (e.target === scheduleModal) {
        scheduleModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && scheduleModal.classList.contains('show')) {
        scheduleModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

scheduleForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('modal-name').value,
        email: document.getElementById('modal-email').value,
        phone: document.getElementById('modal-phone').value,
        time: document.getElementById('modal-time').value,
        message: document.getElementById('modal-message').value
    };
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    alert(`Thank you, ${formData.name}! Your consultation has been scheduled for ${formData.time}. We'll contact you soon to confirm!`);
    
    console.log('Consultation scheduled:', formData);
    
    scheduleForm.reset();
    scheduleModal.classList.remove('show');
    document.body.style.overflow = 'auto';
});