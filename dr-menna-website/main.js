// Removed import './style.css' to allow running without build tools

// Translations
const translations = {
    ar: {
        home: "الرئيسية",
        about: "من نحن",
        services: "خدماتنا",
        contact: "اتصل بنا",
        bookBtn: "احجز موعدك",
        heroTitle: "ابتسامتك المشرقة <br>تبدأ من هنا",
        heroDesc: "عيادة د/ منه شريف لطب وجراحة الفم والأسنان. أحدث التقنيات لراحة وجمال أسنانك.",
        contactBtn: "تواصل معنا",
        servicesTitle: "خدماتنا المتميزة",
        servicesDesc: "نقدم رعاية متكاملة لأسنانك بأحدث الأجهزة والتقنيات",
        aboutTitle: "لماذا تختار عيادتنا؟",
        aboutDesc: "نحرص في عيادة د/ منه شريف على تقديم أفضل خدمة طبية في جو من الراحة والتعقيم العالي.",
        contactTitle: "تواصل معنا",
        contactDesc: "نحن هنا للرد على استفساراتكم وحجز مواعيدكم",
        service1: "طقم كامل متحرك",
        service1Desc: "تركيبات متحركة عالية الجودة لتعويض الأسنان المفقودة واستعادة الابتسامة.",
        service2: "حشو بلاتيني فضي",
        service2Desc: "حشوات بلاتينية متينة تدوم طويلاً وتعالج التسوس بكفاءة عالية.",
        service3: "حشو أبيض ليزر",
        service3Desc: "حشوات تجميلية بلون الأسنان الطبيعي باستخدام تقنية الليزر الحديثة.",
        service4: "إشراف طبي متميز",
        service4Desc: "تحت اشراف معيدين ودكاترة بكلية طب الاسنان جامعة طنطا.",
        service5: "تبييض الأسنان",
        service5Desc: "احصل على ابتسامة ناصعة البياض باستخدام أحدث تقنيات تبييض الأسنان.",
        service6: "علاج الجذور",
        service6Desc: "علاج عصب دقيق وغير مؤلم للحفاظ على أسنانك الطبيعية.",
        service7: "طب أسنان الأطفال",
        service7Desc: "رعاية خاصة ولطيفة لأسنان أطفالك مع جو مرح وغير مخيف.",
        service8: "زراعة الأسنان",
        service8Desc: "حلول دائمة لتعويض الأسنان المفقودة بجودة عالية.",
        address: "طنطا، الغربية",
        rights: "جميع الحقوق محفوظة © 2024 د/ منه شريف"
    },
    en: {
        home: "Home",
        about: "About Us",
        services: "Services",
        contact: "Contact",
        bookBtn: "Book Now",
        heroTitle: "Your Bright Smile <br>Starts Here",
        heroDesc: "Dr. Menna Sherif Dental Clinic. Latest technologies for your dental health and beauty.",
        contactBtn: "Contact Us",
        servicesTitle: "Our Premium Services",
        servicesDesc: "Comprehensive dental care with state-of-the-art equipment.",
        aboutTitle: "Why Choose Us?",
        aboutDesc: "We provide the best medical care in a comfortable and highly sterilized environment.",
        contactTitle: "Get in Touch",
        contactDesc: "We are here to answer your inquiries and book your appointments.",
        service1: "Complete Dentures",
        service1Desc: "High-quality removable dentures to restore missing teeth and smile.",
        service2: "Silver Amalgam Fillings",
        service2Desc: "Durable platinum fillings that treat cavities efficiently.",
        service3: "Laser Composite Fillings",
        service3Desc: "Cosmetic fillings matching natural tooth color using modern laser tech.",
        service4: "Expert Medical Supervision",
        service4Desc: "Under supervision of staff from Tanta University Faculty of Dentistry.",
        service5: "Teeth Whitening",
        service5Desc: "Get a bright white smile using the latest whitening technologies.",
        service6: "Root Canal Treatment",
        service6Desc: "Precise and painless nerve treatment to save your natural teeth.",
        service7: "Pediatric Dentistry",
        service7Desc: "Gentle care for young patients in a fun environment.",
        service8: "Dental Implants",
        service8Desc: "Permanent solutions for replacing missing teeth.",
        address: "Tanta, Gharbia",
        rights: "All rights reserved © 2024 Dr. Menna Sherif"
    }
};

// Initialize Language
let currentLang = 'ar';
const langBtn = document.getElementById('lang-btn');

function updateLanguage(lang) {
    const t = translations[lang];
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    if (langBtn) {
        langBtn.textContent = lang === 'ar' ? 'English' : 'عربي';
    }

    // Update text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'H1') {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });
}

// Bind Event Listener
if (langBtn) {
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateLanguage(currentLang);
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') === '#') return;

        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        header.style.height = '70px';
    } else {
        header.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
        header.style.height = '80px';
    }
});

// Simple intersection observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .about-content, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Add class for animation
const style = document.createElement('style');
style.textContent = `
  .fade-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
