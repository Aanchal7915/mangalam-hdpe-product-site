const body = document.body;
const stickyInfo = document.getElementById('stickyInfo');
const siteHeader = document.getElementById('siteHeader');
const heroSection = document.querySelector('.hero');
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

let lastScroll = window.scrollY;
const scrollThreshold = () => heroSection.offsetTop + heroSection.offsetHeight * 0.7;

function updateStickyHeader() {
  const current = window.scrollY;
  const threshold = scrollThreshold();
  const scrollingDown = current > lastScroll;
  const beyondFold = current > threshold;

  siteHeader.classList.toggle('is-fixed', current > 6);

  if (beyondFold) {
    siteHeader.classList.add('is-fixed');

    if (scrollingDown) {
      stickyInfo.classList.add('is-visible');
      siteHeader.classList.add('has-offset');
    } else {
      stickyInfo.classList.remove('is-visible');
      siteHeader.classList.remove('has-offset');
    }
  } else {
    stickyInfo.classList.remove('is-visible');
    siteHeader.classList.remove('has-offset');
  }

  lastScroll = current;
}

window.addEventListener('scroll', updateStickyHeader, { passive: true });
window.addEventListener('load', updateStickyHeader);
window.addEventListener('resize', updateStickyHeader);

navToggle?.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const slides = [
  'assets/hero-main.jpg',
  'assets/thumb-2.jpg',
  'assets/thumb-3.jpg',
  'assets/thumb-4.jpg',
  'assets/thumb-5.jpg',
  'assets/thumb-6.jpg',
];

let currentSlide = 0;
const mainImage = document.getElementById('mainImage');
const thumbs = Array.from(document.querySelectorAll('.thumb'));
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
const zoomArea = document.getElementById('zoomArea');
const zoomPreview = document.getElementById('zoomPreview');

function setSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  mainImage.src = slides[currentSlide];

  thumbs.forEach((thumb, idx) => {
    thumb.classList.toggle('is-active', idx === currentSlide);
  });

  zoomPreview.style.backgroundImage = `url(${slides[currentSlide]})`;
}

prevSlide?.addEventListener('click', () => setSlide(currentSlide - 1));
nextSlide?.addEventListener('click', () => setSlide(currentSlide + 1));

thumbs.forEach((thumb, idx) => {
  thumb.addEventListener('click', () => setSlide(idx));
});

zoomArea?.addEventListener('mouseenter', () => {
  if (window.innerWidth <= 680) return;
  zoomPreview.classList.add('is-visible');
  zoomPreview.setAttribute('aria-hidden', 'false');
});

zoomArea?.addEventListener('mouseleave', () => {
  zoomPreview.classList.remove('is-visible');
  zoomPreview.setAttribute('aria-hidden', 'true');
});

zoomArea?.addEventListener('mousemove', (event) => {
  const bounds = zoomArea.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
  const y = ((event.clientY - bounds.top) / bounds.height) * 100;
  zoomPreview.style.backgroundPosition = `${x}% ${y}%`;
});

setSlide(0);

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button?.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    faqItems.forEach((entry) => {
      entry.classList.remove('is-open');
      entry.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

function scrollCardTrack(trackId, direction = 1) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const amount = track.clientWidth * 0.84 * direction;
  track.scrollBy({ left: amount, behavior: 'smooth' });
}

document.getElementById('industryPrev')?.addEventListener('click', () => scrollCardTrack('industryTrack', -1));
document.getElementById('industryNext')?.addEventListener('click', () => scrollCardTrack('industryTrack', 1));

const processData = {
  raw: {
    title: 'High-Grade Raw Material Selection',
    text: 'Premium PE100 grade raw material is inspected for consistency, purity, and melt flow characteristics before production begins.',
    points: ['PE100 grade material', 'Optimal molecular weight distribution'],
  },
  extrusion: {
    title: 'Precision Extrusion Control',
    text: 'Computer-controlled extrusion maintains wall thickness and melt stability to ensure consistent output through the line.',
    points: ['Controlled temperature profile', 'Stable output across long runs'],
  },
  cooling: {
    title: 'Progressive Cooling and Stabilization',
    text: 'Cooling tanks gradually stabilize the extruded pipe and preserve shape accuracy without introducing thermal stress.',
    points: ['Uniform cooling stages', 'Reduced ovality and distortion'],
  },
  sizing: {
    title: 'Dimensional Sizing Accuracy',
    text: 'Vacuum calibration and haul-off synchronization keep the outer diameter and wall profile within target tolerances.',
    points: ['Accurate diameter control', 'Improved roundness'],
  },
  quality: {
    title: 'Inline Quality Control',
    text: 'Continuous monitoring verifies dimensions, finish quality, and production consistency throughout the manufacturing cycle.',
    points: ['Live process checks', 'Consistent batch quality'],
  },
  marking: {
    title: 'Clear Product Marking',
    text: 'Each pipe is marked for traceability with relevant standards, size information, and production identifiers.',
    points: ['Traceable production codes', 'Standards and size labeling'],
  },
  cutting: {
    title: 'Accurate Length Cutting',
    text: 'Automatic cutting systems deliver clean edges and repeatable lengths for downstream handling and packaging.',
    points: ['Clean end finish', 'Repeatable cut accuracy'],
  },
  packaging: {
    title: 'Safe Packaging and Dispatch',
    text: 'Finished products are bundled and protected for transit so installation sites receive material in ready-to-use condition.',
    points: ['Secure bundling', 'Damage-conscious dispatch handling'],
  },
};

const processTabs = document.querySelectorAll('.tab');
const processTitle = document.getElementById('processTitle');
const processText = document.getElementById('processText');
const processPoints = document.getElementById('processPoints');

processTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.stage;
    const data = processData[key];
    if (!data) return;

    processTabs.forEach((entry) => entry.classList.remove('is-active'));
    tab.classList.add('is-active');
    processTitle.textContent = data.title;
    processText.textContent = data.text;
    processPoints.innerHTML = data.points.map((point) => `<li>${point}</li>`).join('');
  });
});

const quoteForm = document.getElementById('quoteForm');
const formMessage = document.getElementById('formMessage');

quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(quoteForm);
  const fullName = String(formData.get('fullName') || '').trim();
  const companyName = String(formData.get('companyName') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneOk = phone.replace(/[^\d+]/g, '').length >= 10;

  if (!fullName || !companyName || !emailOk || !phoneOk) {
    formMessage.textContent = 'Please complete all fields with a valid email address and phone number.';
    return;
  }

  formMessage.textContent = 'Quote request captured. You can now connect this form to your backend or email workflow.';
  quoteForm.reset();
});
