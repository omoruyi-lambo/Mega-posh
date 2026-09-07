const WHATSAPP_NUMBER = '2348035658675';

const services = [
  ['Classic Haircut', 'Clean, sharp and timeless.', '30 mins', '₦5,000', 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=700&q=80'],
  ['Skin Fade', 'Smooth fades, clean finish.', '40 mins', '₦7,000', 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=700&q=80'],
  ['Beard Trim', 'Shape, style and define.', '20 mins', '₦4,000', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=80'],
  ['Hair + Beard', 'The complete package.', '60 mins', '₦10,000', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=80'],
  ['Kids Cut', 'Fresh looks for young kings.', '30 mins', '₦4,000', 'https://images.unsplash.com/photo-1599351431613-18ef1fdd27e1?auto=format&fit=crop&w=700&q=80'],
  ['VIP Package', 'Premium grooming experience.', '90 mins', '₦15,000', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80']
];
const barbers = [
  ['Daniel K.', 'Lead Barber', '8 years', '126', 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?auto=format&fit=crop&w=600&q=85'],
  ['Samuel T.', 'Senior Barber', '6 years', '98', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=85'],
  ['David O.', 'Barber', '5 years', '84', 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=600&q=85'],
  ['Emeka J.', 'Barber', '4 years', '73', 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=600&q=85'],
  ['Chinedu A.', 'Barber', '3 years', '65', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=85']
];
const gallery = [
  ['Modern fade haircut', 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1100&q=85'],
  ['Barbershop interior', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=85'],
  ['Barber working with a client', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=85'],
  ['Beard grooming detail', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=85'],
  ['Back of head haircut detail', 'https://images.unsplash.com/photo-1599351431613-18ef1fdd27e1?auto=format&fit=crop&w=800&q=85']
];
const testimonials = [
  ['Tunde A.', 'The attention to detail is unmatched. I walked out feeling like a completely new person.', 'https://i.pravatar.cc/100?img=12'],
  ['Chisom E.', 'Clean space, great music and an even better fade. MEGAPOSH is now my regular spot.', 'https://i.pravatar.cc/100?img=33'],
  ['Kelvin M.', 'They understood exactly what I wanted. Professional service from booking to finish.', 'https://i.pravatar.cc/100?img=53']
];
const times = ['9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM','5:30 PM'];

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const bookingForm = $('#booking-form');
const serviceSelect = $('#service');
const barberSelect = $('#barber');
const dateInput = $('#date');
let bookingData = null;

function renderCards() {
  $('#service-grid').innerHTML = services.map((service) => `<article class="service-card reveal"><img class="service-image" src="${service[4]}" alt="${service[0]}" width="700" height="500" loading="lazy"><div class="service-body"><h3>${service[0]}</h3><p>${service[1]}</p><div class="service-meta"><div><small>${service[2]}</small><strong class="price">${service[3]}</strong></div><button class="mini-book" type="button" data-service="${service[0]}">Book Now ↗</button></div></div></article>`).join('');
  $('#barber-grid').innerHTML = barbers.map((barber) => `<article class="barber-card reveal"><div class="barber-photo"><img src="${barber[4]}" alt="${barber[0]}, ${barber[1]}" width="600" height="700" loading="lazy"></div><div class="barber-info"><h3>${barber[0]}</h3><p>${barber[1]} · ${barber[2]}</p><div class="barber-rating">★★★★★ <span>${barber[3]} reviews</span></div><button class="barber-book" type="button" data-barber="${barber[0]}">Book with ${barber[0].split(' ')[0]} →</button></div></article>`).join('');
  $('#gallery-grid').innerHTML = gallery.map((item, index) => `<button class="gallery-item" type="button" data-gallery-index="${index}"><img src="${item[1]}" alt="${item[0]}" width="900" height="700" loading="lazy"><span class="visually-hidden">Open ${item[0]}</span></button>`).join('');
  $('#review-track').innerHTML = testimonials.map((review) => `<article class="review-card"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“${review[1]}”</blockquote><div class="reviewer"><img src="${review[2]}" alt="${review[0]}" width="100" height="100" loading="lazy">${review[0]}</div></article>`).join('');
  services.forEach((service) => serviceSelect.add(new Option(service[0], service[0])));
  barberSelect.add(new Option('Any Available Barber', 'Any Available Barber'));
  barbers.forEach((barber) => barberSelect.add(new Option(barber[0], barber[0])));
  times.forEach((time) => $('#time').add(new Option(time, time)));
}

function openBooking({ service = '', barber = '' } = {}) {
  const modal = $('#booking');
  serviceSelect.value = service;
  barberSelect.value = barber;
  updateSelectedService();
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  window.setTimeout(() => (service ? serviceSelect : $('#name')).focus(), 220);
}

function resetBooking() {
  bookingForm.reset();
  bookingForm.hidden = false;
  $('.panel-heading').hidden = false;
  $('#booking-success').hidden = true;
  $('#form-status').textContent = '';
  $$('.field-error').forEach((error) => { error.textContent = ''; });
  $$('#booking-form label').forEach((label) => label.classList.remove('has-error'));
  bookingData = null;
  updateSelectedService();
}

function closeBooking() {
  const modal = $('#booking');
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  resetBooking();
}

function updateSelectedService() {
  const selected = services.find((service) => service[0] === serviceSelect.value);
  const summary = $('#selected-service');
  if (!summary) return;
  summary.hidden = !selected;
  if (selected) {
    $('.selected-service-name', summary).textContent = selected[0];
    $('.selected-service-price', summary).textContent = selected[3];
  }
}

function setupNavigation() {
  const header = $('#site-header');
  const toggle = $('.menu-toggle');
  const panel = $('#primary-nav');
  const closeMenu = () => { panel.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); document.body.classList.remove('menu-open'); };
  toggle.addEventListener('click', () => { const open = panel.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); document.body.classList.toggle('menu-open', open); });
  $$('.nav-link, .nav-book').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => { if (panel.classList.contains('open') && !panel.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
  const sections = $$('main section[id]:not(#booking)');
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) $$('.nav-link').forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => observer.observe(section));
}

function setupReveal() {
  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  $$('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((element) => revealObserver.observe(element));
}

function setupCounters() {
  const counters = $$('.hero-stats strong');
  const animateCounter = (element) => {
    const original = element.textContent.trim();
    const numeric = Number.parseFloat(original.replace(/[^0-9.]/g, ''));
    const suffix = original.replace(/[0-9.]/g, '');
    if (!Number.isFinite(numeric)) return;
    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = numeric >= 10 ? Math.round(numeric * eased) : (numeric * eased).toFixed(numeric % 1 ? 1 : 0);
      element.textContent = `${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries, instance) => entries.forEach((entry) => { if (entry.isIntersecting) { animateCounter(entry.target); instance.unobserve(entry.target); } }), { threshold: .7 });
  counters.forEach((counter) => observer.observe(counter));
}

function setupScrollToTop() {
  const button = $('#scroll-top');
  window.addEventListener('scroll', () => button.classList.toggle('is-visible', window.scrollY > 600), { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function setupLoader() {
  window.addEventListener('load', () => window.setTimeout(() => $('#site-loader').classList.add('is-hidden'), 250), { once: true });
  window.setTimeout(() => $('#site-loader')?.classList.add('is-hidden'), 1400);
}

function setupLightbox() {
  const lightbox = $('#lightbox');
  const image = $('#lightbox-image');
  const caption = $('#lightbox-caption');
  let current = 0;
  const show = (index) => { current = (index + gallery.length) % gallery.length; image.src = gallery[current][1]; image.alt = gallery[current][0]; caption.textContent = `${gallery[current][0]} · ${String(current + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`; };
  const close = () => { lightbox.hidden = true; document.body.classList.remove('lightbox-open'); };
  $$('.gallery-item').forEach((item) => item.addEventListener('click', () => { show(Number(item.dataset.galleryIndex)); lightbox.hidden = false; document.body.classList.add('lightbox-open'); $('#lightbox-close').focus(); }));
  $('#lightbox-close').addEventListener('click', close); $('#lightbox-prev').addEventListener('click', () => show(current - 1)); $('#lightbox-next').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => { if (lightbox.hidden) return; if (event.key === 'Escape') close(); if (event.key === 'ArrowLeft') show(current - 1); if (event.key === 'ArrowRight') show(current + 1); });
  $('#view-all-photos').addEventListener('click', () => { show(0); lightbox.hidden = false; document.body.classList.add('lightbox-open'); });
}

function setupReviews() {
  const track = $('#review-track');
  const dots = $('#review-dots');
  let current = 0;
  let autoplay;
  let touchStart = 0;
  dots.innerHTML = testimonials.map((_, index) => `<button class="review-dot${index === 0 ? ' active' : ''}" type="button" aria-label="Show testimonial ${index + 1}" data-review-index="${index}"></button>`).join('');
  const update = () => {
    track.style.transform = window.matchMedia('(max-width: 760px)').matches ? `translateX(-${current * 100}%)` : 'none';
    $('#review-count').textContent = `${String(current + 1).padStart(2, '0')} / ${String(testimonials.length).padStart(2, '0')}`;
    $$('.review-dot', dots).forEach((dot, index) => { dot.classList.toggle('active', index === current); dot.setAttribute('aria-current', index === current ? 'true' : 'false'); });
  };
  const move = (step) => { current = (current + step + testimonials.length) % testimonials.length; update(); };
  const pause = () => { window.clearInterval(autoplay); };
  const resume = () => { pause(); if (window.matchMedia('(max-width: 760px)').matches) autoplay = window.setInterval(() => move(1), 5500); };
  $('#review-prev').addEventListener('click', () => { move(-1); pause(); });
  $('#review-next').addEventListener('click', () => { move(1); pause(); });
  $$('.review-dot', dots).forEach((dot) => dot.addEventListener('click', () => { current = Number(dot.dataset.reviewIndex); update(); pause(); }));
  track.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0].clientX; pause(); }, { passive: true });
  track.addEventListener('touchend', (event) => { const distance = event.changedTouches[0].clientX - touchStart; if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1); resume(); }, { passive: true });
  window.addEventListener('resize', () => { update(); resume(); });
  update();
  resume();
}

function setError(field, message) { const wrapper = field.closest('label'); wrapper.classList.toggle('has-error', Boolean(message)); $('.field-error', wrapper).textContent = message; }
function validateForm() {
  let valid = true;
  [['name', 'Please enter your name.'], ['phone', 'Please enter a valid phone number.'], ['service', 'Please choose a service.'], ['barber', 'Please choose a barber.'], ['date', 'Please choose a date.'], ['time', 'Please choose a time.']].forEach(([id, message]) => { const field = $(`#${id}`); const invalid = !field.value.trim() || (id === 'phone' && field.value.replace(/\D/g, '').length < 7) || (id === 'date' && field.value < dateInput.min); setError(field, invalid ? message : ''); if (invalid) valid = false; });
  return valid;
}

function setupBooking() {
  const modal = $('#booking');
  modal.classList.add('booking-modal');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  $('.panel-heading').innerHTML = '<p class="eyebrow">Book an Appointment</p><p>Choose your service, barber and preferred time.</p>';
  $('.booking-panel').insertAdjacentHTML('afterbegin', '<button class="modal-close" type="button" aria-label="Close appointment form">×</button>');
  $('.booking-panel').insertAdjacentHTML('beforeend', '<div class="selected-service" id="selected-service" hidden><div><span>Selected Service</span><strong class="selected-service-name"></strong></div><div><span>Price</span><strong class="selected-service-price"></strong></div></div>');
  $('.success-actions').insertAdjacentHTML('beforeend', '<button class="button button-outline" id="booking-done" type="button">Done</button>');
  $('.modal-close').addEventListener('click', closeBooking);
  $('#booking-done').addEventListener('click', closeBooking);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeBooking(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && modal.classList.contains('is-open')) closeBooking(); });
  $$('.button[href="#booking"]').forEach((button) => button.addEventListener('click', (event) => { event.preventDefault(); openBooking(); }));
  $$('a[href*="wa.me"]').forEach((link) => { link.href = `https://wa.me/${WHATSAPP_NUMBER}`; });
  dateInput.min = new Date().toISOString().split('T')[0];
  document.addEventListener('click', (event) => { const serviceButton = event.target.closest('[data-service]'); const barberButton = event.target.closest('[data-barber]'); if (serviceButton) openBooking({ service: serviceButton.dataset.service }); if (barberButton) openBooking({ barber: barberButton.dataset.barber }); });
  $$('#booking-form input, #booking-form select, #booking-form textarea').forEach((field) => field.addEventListener('input', () => setError(field, '')));
  serviceSelect.addEventListener('change', updateSelectedService);
  bookingForm.addEventListener('submit', (event) => { event.preventDefault(); $('#form-status').textContent = ''; if (!validateForm()) { $('#form-status').textContent = 'Please check the highlighted fields and try again.'; return; } const form = new FormData(bookingForm); bookingData = Object.fromEntries(form.entries()); $('#booking-summary').innerHTML = [['Service', bookingData.service], ['Barber', bookingData.barber], ['Date', bookingData.date], ['Time', bookingData.time]].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join(''); bookingForm.hidden = true; $('.panel-heading').hidden = true; $('#booking-success').hidden = false; });
  bookingForm.addEventListener('submit', () => { if (!bookingData) return; const selected = services.find((service) => service[0] === bookingData.service); const formattedDate = new Date(`${bookingData.date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); $('#booking-success h3').textContent = `Thanks, ${bookingData.name}. Your booking request has been received.`; $('#booking-summary').innerHTML = [['Service', bookingData.service], ['Barber', bookingData.barber], ['Date', formattedDate], ['Time', bookingData.time], ['Price', selected ? selected[3] : '—']].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join(''); });
  $('#new-booking').textContent = 'Make another request';
  $('#new-booking').addEventListener('click', resetBooking);
  $('#whatsapp-button').addEventListener('click', () => { if (!bookingData) return; const text = `Hello MEGAPOSH, I would like to request an appointment.%0A%0AName: ${encodeURIComponent(bookingData.name)}%0APhone: ${encodeURIComponent(bookingData.phone)}%0AService: ${encodeURIComponent(bookingData.service)}%0ABarber: ${encodeURIComponent(bookingData.barber)}%0ADate: ${encodeURIComponent(bookingData.date)}%0ATime: ${encodeURIComponent(bookingData.time)}%0ANotes: ${encodeURIComponent(bookingData.notes || 'None')}`; window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener'); });
}

renderCards(); setupNavigation(); setupReveal(); setupCounters(); setupLightbox(); setupReviews(); setupBooking(); setupScrollToTop(); setupLoader();
