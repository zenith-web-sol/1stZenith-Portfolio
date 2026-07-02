// ─── CURSOR ───
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
});

function animateTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  trail.style.transform = `translate(${tx - 16}px, ${ty - 16}px)`;
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('a, button, .menu-tab, .testi-dot').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform += ' scale(2.5)');
  el.addEventListener('mouseleave', () => { cursor.style.transform = cursor.style.transform.replace(' scale(2.5)', ''); });
});

// ─── NAV SCROLL ───
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ─── MOBILE MENU ───
function openMobileMenu() { document.getElementById('mobileMenu').classList.add('open'); }
function closeMobileMenu() { document.getElementById('mobileMenu').classList.remove('open'); }
document.getElementById('menuClose').addEventListener('click', closeMobileMenu);

// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
reveals.forEach(r => revealObs.observe(r));

// ─── MENU DATA ───
const menuData = {
  starters: [
    { emoji: '🥙', name: 'Galouti Kebab', hindi: 'गलौटी कबाब', desc: 'The legendary Lucknowi melt-in-the-mouth kebab made with 156 spices, pan-seared on iron tawa.', price: 380, veg: false },
    { emoji: '🫓', name: 'Bedai with Sabzi', hindi: 'बेड़ई सब्जी', desc: 'Banarasi deep-fried puri stuffed with urad dal, served with dry potato masala — a Varanasi morning icon.', price: 180, veg: true },
    { emoji: '🧆', name: 'Aloo Tikki Chaat', hindi: 'आलू टिक्की चाट', desc: 'Crispy potato patties topped with tangy tamarind chutney, mint water, and whipped yogurt.', price: 150, veg: true },
    { emoji: '🍢', name: 'Seekh Kebab', hindi: 'सीख कबाब', desc: 'Minced lamb with aromatic spices, shaped on skewers and slow-roasted over charcoal embers.', price: 420, veg: false },
    { emoji: '🫕', name: 'Dahi Vada', hindi: 'दही बड़ा', desc: 'Soft lentil dumplings soaked in chilled yogurt, drizzled with saunth and garnished with boondi.', price: 140, veg: true },
    { emoji: '🌯', name: 'Kachori Sabzi', hindi: 'कचौड़ी सब्जी', desc: 'Flaky wheat kachori filled with spiced moong dal, served with tangy Agra-style kadhi.', price: 160, veg: true },
  ],
  mains: [
    { emoji: '🍲', name: 'Lucknowi Dum Biryani', hindi: 'लखनवी दम बिरयानी', desc: 'Aged Basmati slow-cooked in sealed handi with saffron, whole spices, and tender mutton on the bone.', price: 680, veg: false },
    { emoji: '🥘', name: 'Awadhi Nihari', hindi: 'अवधी निहारी', desc: 'Slow-cooked bone broth stew with tender mutton shanks, simmered overnight with 24 aromatic spices.', price: 540, veg: false },
    { emoji: '🫕', name: 'Panchmel Dal', hindi: 'पंचमेल दाल', desc: 'Five lentils slow-cooked with turmeric, asafoetida, and finished with a mustard-ghee tarka. Comfort in a bowl.', price: 250, veg: true },
    { emoji: '🌽', name: 'Baati Churma Dal', hindi: 'बाटी चूरमा दाल', desc: 'Baked wheat balls served with ghee-laden churma and spiced panchmel dal — a festive Purvanchal platter.', price: 320, veg: true },
    { emoji: '🫙', name: 'Litti Chokha', hindi: 'लिट्टी चोखा', desc: 'Roasted wheat balls stuffed with sattu, paired with smoky brinjal and tomato bharta. Earthy perfection.', price: 280, veg: true },
    { emoji: '🍛', name: 'Shahi Paneer', hindi: 'शाही पनीर', desc: 'Cottage cheese cubes in a royal saffron-cashew gravy, inspired by the Mughal courts of Agra.', price: 360, veg: true },
  ],
  breads: [
    { emoji: '🫓', name: 'Warqi Paratha', hindi: 'वर्की परांठा', desc: 'Layered, flaky bread with dozens of delicate pastry-like sheets, a true Awadhi bread-making art form.', price: 80, veg: true },
    { emoji: '🍞', name: 'Sheermal', hindi: 'शीरमाल', desc: 'Saffron-infused sweet bread baked in tandoor, the prized accompaniment to Lucknowi kebabs and stews.', price: 70, veg: true },
    { emoji: '🌾', name: 'Tehri', hindi: 'तहरी', desc: 'UP-style yellow rice cooked with seasonal vegetables, turmeric, and whole spices. Soul food of Awadh.', price: 220, veg: true },
    { emoji: '🫙', name: 'Mutton Pulao', hindi: 'मटन पुलाव', desc: 'Long-grain Basmati cooked gently in reduced yakhni stock with cardamom, rose water, and fried onions.', price: 480, veg: false },
  ],
  sweets: [
    { emoji: '🍮', name: 'Malaiyo', hindi: 'मलइयो', desc: 'A seasonal Banarasi winter dessert — frothy, cloud-light saffron-infused cream eaten with rabri. Ethereal.', price: 160, veg: true },
    { emoji: '🍯', name: 'Shahi Tukda', hindi: 'शाही टुकड़ा', desc: 'Fried bread soaked in reduced milk flavoured with rose water, topped with silver varq and pistachios.', price: 190, veg: true },
    { emoji: '🍦', name: 'Kulfi Falooda', hindi: 'कुल्फी फालूदा', desc: 'Dense saffron-pistachio kulfi served over rose falooda noodles and chilled basil seeds. An Agra classic.', price: 180, veg: true },
    { emoji: '☕', name: 'Thandai', hindi: 'ठंडाई', desc: 'Chilled almond-milk drink spiced with saffron, cardamom, fennel seeds, and rose petals. Pure Holi magic.', price: 120, veg: true },
  ]
};

function renderMenu(tab) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '';
  menuData[tab].forEach((item, i) => {
    grid.innerHTML += `
      <div class="menu-card reveal ${i < 3 ? 'reveal-delay-' + (i + 1) : ''}">
        <div class="menu-card-top">
          <div class="menu-card-emoji">${item.emoji}</div>
          <div class="${item.veg ? 'menu-badge-veg' : 'menu-badge-nonveg'}"></div>
        </div>
        <div class="menu-card-name">${item.name}</div>
        <span class="menu-card-hindi">${item.hindi}</span>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <div class="menu-price"><sup>₹</sup>${item.price}</div>
          <button class="menu-order-btn" onclick="addToOrder('${item.name}')">Add to Order</button>
        </div>
      </div>
    `;
  });
  // re-observe new cards
  document.querySelectorAll('.menu-card.reveal').forEach(r => revealObs.observe(r));
}

document.getElementById('menuTabs').addEventListener('click', e => {
  if (e.target.classList.contains('menu-tab')) {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    renderMenu(e.target.dataset.tab);
  }
});

renderMenu('starters');

// ─── ADD TO ORDER TOAST ───
function addToOrder(name) {
  const toast = document.createElement('div');
  toast.textContent = `✔ ${name} added to your order`;
  toast.style.cssText = `
    position:fixed; bottom:2rem; right:2rem;
    background:var(--saffron); color:#fff;
    padding:0.9rem 1.5rem; font-family:'Jost',sans-serif;
    font-size:0.82rem; letter-spacing:0.08em;
    z-index:9999; box-shadow:0 8px 24px rgba(232,117,26,0.35);
    animation: toastIn 0.4s cubic-bezier(0.22,1,0.36,1);
  `;
  const style = document.createElement('style');
  style.textContent = `@keyframes toastIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }`;
  document.head.appendChild(style);
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = '0.3s'; setTimeout(() => toast.remove(), 300); }, 2500);
}

// ─── TESTIMONIALS ───
let currentTesti = 0;
const testiCards = document.querySelectorAll('.testi-card');
const testiDots = document.querySelectorAll('.testi-dot');

function goToTesti(idx) {
  testiCards[currentTesti].classList.remove('active');
  testiDots[currentTesti].classList.remove('active');
  currentTesti = idx;
  testiCards[currentTesti].classList.add('active');
  testiDots[currentTesti].classList.add('active');
}

testiDots.forEach(dot => {
  dot.addEventListener('click', () => goToTesti(+dot.dataset.idx));
});

setInterval(() => goToTesti((currentTesti + 1) % testiCards.length), 5000);

// ─── RESERVATION FORM ───
function handleReservation(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = '✔ Reservation Confirmed!';
  btn.style.background = '#2E7D32';
  setTimeout(() => {
    btn.textContent = 'Confirm Reservation →';
    btn.style.background = '';
    e.target.reset();
  }, 3500);
}