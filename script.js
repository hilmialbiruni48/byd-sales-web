// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const vehicleSelect = document.getElementById('vehicleSelect');
const dpSlider = document.getElementById('dpSlider');
const dpPercent = document.getElementById('dpPercent');
const dpAmount = document.getElementById('dpAmount');
const tenorButtons = document.querySelectorAll('.tenor-btn');
const resultModel = document.getElementById('resultModel');
const monthlyPayment = document.getElementById('monthlyPayment');
const otrPrice = document.getElementById('otrPrice');
const dpValue = document.getElementById('dpValue');
const loanAmount = document.getElementById('loanAmount');
const tenorValue = document.getElementById('tenorValue');
const waSimulator = document.getElementById('waSimulator');

// ===== State =====
let selectedPrice = 0;
let selectedModel = '';
let dpPercentage = 30;
let tenor = 36;
const interestRate = 6.5; // 6.5% p.a flat

// ===== Utility Functions =====
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(number);
}

function formatRupiahShort(number) {
    if (number >= 1000000000) {
        return 'Rp ' + (number / 1000000000).toFixed(1) + ' M';
    }
    if (number >= 1000000) {
        return 'Rp ' + (number / 1000000).toFixed(1) + ' Jt';
    }
    return formatRupiah(number);
}

// ===== Navigation =====
// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close menu when clicking nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== Credit Simulator =====
function calculateMonthlyPayment() {
    if (selectedPrice <= 0) {
        resetSimulator();
        return;
    }

    const dp = selectedPrice * (dpPercentage / 100);
    const loan = selectedPrice - dp;
    const totalInterest = loan * (interestRate / 100) * (tenor / 12);
    const totalLoan = loan + totalInterest;
    const monthly = totalLoan / tenor;

    // Update display
    resultModel.textContent = selectedModel || 'Pilih unit terlebih dahulu';
    otrPrice.textContent = formatRupiah(selectedPrice);
    dpValue.textContent = formatRupiah(dp);
    loanAmount.textContent = formatRupiah(loan);
    tenorValue.textContent = `${tenor} bulan`;
    monthlyPayment.textContent = formatRupiah(Math.round(monthly));
    dpAmount.textContent = formatRupiah(dp);

    // Update WhatsApp link
    const message = encodeURIComponent(
        `Halo Biru, saya tertarik dengan ${selectedModel}.\n\n` +
        `Simulasi Kredit:\n` +
        `• Harga OTR: ${formatRupiah(selectedPrice)}\n` +
        `• DP (${dpPercentage}%): ${formatRupiah(dp)}\n` +
        `• Tenor: ${tenor} bulan\n` +
        `• Estimasi Cicilan: ${formatRupiah(Math.round(monthly))}/bulan\n\n` +
        `Mohon info lebih lanjut. Terima kasih!`
    );
    waSimulator.href = `https://wa.me/62895392525133?text=${message}`;
}

function resetSimulator() {
    resultModel.textContent = 'Pilih unit terlebih dahulu';
    otrPrice.textContent = 'Rp 0';
    dpValue.textContent = 'Rp 0';
    loanAmount.textContent = 'Rp 0';
    monthlyPayment.textContent = 'Rp 0';
    dpAmount.textContent = 'Rp 0';
    waSimulator.href = 'https://wa.me/62895392525133?text=Halo%20Biru,%20saya%20tertarik%20dengan%20mobil%20BYD.%20Boleh%20info%20lebih%20lanjut?';
}

// Vehicle select handler
vehicleSelect.addEventListener('change', (e) => {
    const option = e.target.options[e.target.selectedIndex];
    selectedPrice = parseInt(e.target.value) || 0;
    selectedModel = option.dataset.model || '';
    calculateMonthlyPayment();
});

// DP slider handler
dpSlider.addEventListener('input', (e) => {
    dpPercentage = parseInt(e.target.value);
    dpPercent.textContent = `${dpPercentage}%`;
    calculateMonthlyPayment();
});

// Tenor buttons handler
tenorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tenorButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tenor = parseInt(btn.dataset.tenor);
        calculateMonthlyPayment();
    });
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.vehicle-card, .result-card, .contact-card, .visual-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animation class styles
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    resetSimulator();
    
    // Add staggered animation to vehicle cards
    document.querySelectorAll('.vehicle-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});

// ===== Variant Click Handler =====
document.querySelectorAll('.variant').forEach(variant => {
    variant.addEventListener('click', () => {
        const price = parseInt(variant.dataset.price);
        const modelName = variant.closest('.vehicle-card').querySelector('.vehicle-name').textContent;
        const variantText = variant.textContent.split(' - ')[0];
        
        // Update simulator
        selectedPrice = price;
        selectedModel = `${modelName} ${variantText}`;
        
        // Find and select the matching option in dropdown
        const options = vehicleSelect.querySelectorAll('option');
        options.forEach(option => {
            if (parseInt(option.value) === price && option.dataset.model && option.dataset.model.includes(variantText)) {
                vehicleSelect.value = option.value;
            }
        });
        
        calculateMonthlyPayment();
        
        // Scroll to simulator
        document.getElementById('simulator').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
