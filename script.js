/* ============ CONFIG ============ */
// ⚠️ ЗАМЕНИТЕ на реальный номер WhatsApp администратора/доставки в международном формате (без + и пробелов)
const WHATSAPP_NUMBER = "77001234567";

/* ============ MENU DATA ============ */
const MENU = [
  {
    cat: "combo", catLabel: "Комбо",
    items: [
      { id:"c1", name:"Combo Classic", desc:"6 наггетсов, картофель фри, соус, напиток 0.5л", price:2690, img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop", badge:"Хит" },
      { id:"c2", name:"Combo Mega", desc:"10 наггетсов, картофель фри, лаваш, 2 соуса, напиток", price:3990, img:"https://images.unsplash.com/photo-1610614819513-58e34989848b?q=80&w=600&auto=format&fit=crop", badge:"Топ" },
      { id:"c3", name:"Combo Duo", desc:"2 бургера, картофель фри, 2 напитка — для двоих", price:4590, img:"https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop" },
      { id:"c4", name:"Combo Kids", desc:"4 наггетса, мини фри, сок, игрушка-сюрприз", price:1890, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  {
    cat: "chicken", catLabel: "Курица / Наггетсы",
    items: [
      { id:"n1", name:"Наггетсы (6 шт)", desc:"Хрустящие наггетсы из куриного филе", price:1290, img:"https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop" },
      { id:"n2", name:"Наггетсы (12 шт)", desc:"Хрустящие наггетсы из куриного филе, порция побольше", price:2190, img:"https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=600&auto=format&fit=crop", badge:"Хит" },
      { id:"n3", name:"Криспи стрипсы", desc:"Полоски куриного филе в хрустящей панировке, 5 шт", price:1990, img:"https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=600&auto=format&fit=crop" },
      { id:"n4", name:"Крылышки BBQ", desc:"Куриные крылышки в остром BBQ соусе, 6 шт", price:2290, img:"https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=600&auto=format&fit=crop", badge:"Острое" },
      { id:"n5", name:"Бакет чикен 9 шт", desc:"Жареные куски курицы в хрустящей панировке, ведёрко", price:3490, img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop" },
      { id:"n6", name:"Попкорн чикен", desc:"Кусочки куриного филе, обжаренные до хруста", price:1590, img:"https://images.unsplash.com/photo-1619881589738-7a3d0b2f8f5a?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  {
    cat: "sandwich", catLabel: "Лаваши / Бургеры",
    items: [
      { id:"b1", name:"Лаваш Классик", desc:"Куриное филе, свежие овощи, фирменный соус", price:1590, img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
      { id:"b2", name:"Лаваш Спайси", desc:"Острое куриное филе, овощи, кисло-острый соус", price:1690, img:"https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop", badge:"Острое" },
      { id:"b3", name:"Chicken Burger", desc:"Хрустящее филе, сыр чеддер, соус, булочка бриошь", price:1990, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop", badge:"Хит" },
      { id:"b4", name:"Double Burger", desc:"Двойное куриное филе, сыр, бекон, соус BBQ", price:2590, img:"https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop" },
      { id:"b5", name:"Цезарь ролл", desc:"Куриное филе, салат, пармезан, соус цезарь в лаваше", price:1790, img:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  {
    cat: "drinks", catLabel: "Напитки",
    items: [
      { id:"d1", name:"Coca-Cola 0.5л", desc:"Классическая газировка", price:490, img:"https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=600&auto=format&fit=crop" },
      { id:"d2", name:"Fanta 0.5л", desc:"Апельсиновая газировка", price:490, img:"https://images.unsplash.com/photo-1624517452488-04869289c4ca?q=80&w=600&auto=format&fit=crop" },
      { id:"d3", name:"Домашний лимонад", desc:"Свежий лимон, мята, лёд, 0.5л", price:790, img:"https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=600&auto=format&fit=crop" },
      { id:"d4", name:"Айран", desc:"Освежающий кисломолочный напиток", price:390, img:"https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=600&auto=format&fit=crop" },
      { id:"d5", name:"Вода 0.5л", desc:"Негазированная питьевая вода", price:250, img:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  {
    cat: "sauces", catLabel: "Соусы",
    items: [
      { id:"s1", name:"Сырный соус", desc:"Нежный сливочно-сырный соус", price:290, img:"https://images.unsplash.com/photo-1626200926749-77406c56d6cf?q=80&w=600&auto=format&fit=crop" },
      { id:"s2", name:"BBQ соус", desc:"Дымный барбекю соус", price:290, img:"https://images.unsplash.com/photo-1613456212657-a83f8a56d0c8?q=80&w=600&auto=format&fit=crop" },
      { id:"s3", name:"Кетчуп", desc:"Классический томатный кетчуп", price:190, img:"https://images.unsplash.com/photo-1607690424560-35d967d6ad7b?q=80&w=600&auto=format&fit=crop" },
      { id:"s4", name:"Острый соус", desc:"Соус чили для любителей остренького", price:290, img:"https://images.unsplash.com/photo-1589135233293-8b13a3f9d94f?q=80&w=600&auto=format&fit=crop" }
    ]
  }
];

/* ============ STATE ============ */
let cart = {}; // { itemId: qty }

const ALL_ITEMS = {};
MENU.forEach(sec => sec.items.forEach(it => ALL_ITEMS[it.id] = { ...it, cat: sec.cat }));

/* ============ RENDER MENU ============ */
const catsBar = document.getElementById('catsBar');
const menuSections = document.getElementById('menuSections');

function renderCats(activeCat){
  catsBar.innerHTML = `<button class="cat-btn ${activeCat==='all'?'active':''}" data-cat="all">✨ Все</button>` +
    MENU.map(sec => `<button class="cat-btn ${activeCat===sec.cat?'active':''}" data-cat="${sec.cat}">${sec.catLabel}</button>`).join('');

  catsBar.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      renderCats(cat);
      renderMenu(cat);
    });
  });
}

function itemCardHTML(item){
  const qty = cart[item.id] || 0;
  return `
    <div class="card" data-id="${item.id}">
      <div class="card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="card-footer">
          <span class="price">${item.price.toLocaleString('ru-RU')} ₸</span>
          <div class="qty-slot">
            ${qty === 0
              ? `<button class="add-btn" data-add="${item.id}">+ Добавить</button>`
              : `<div class="qty-box">
                   <button data-dec="${item.id}">−</button>
                   <span>${qty}</span>
                   <button data-inc="${item.id}">+</button>
                 </div>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMenu(filterCat){
  const sections = filterCat === 'all' ? MENU : MENU.filter(s => s.cat === filterCat);
  menuSections.innerHTML = sections.map(sec => `
    <section id="sec-${sec.cat}" style="margin-bottom:30px;">
      <h2 class="section-title">${categoryIcon(sec.cat)} ${sec.catLabel}</h2>
      <div class="grid">
        ${sec.items.map(itemCardHTML).join('')}
      </div>
    </section>
  `).join('');
  attachMenuEvents();
}

function categoryIcon(cat){
  return { combo:'🍱', chicken:'🍗', sandwich:'🌯', drinks:'🥤', sauces:'🥫' }[cat] || '🍽️';
}

function attachMenuEvents(){
  menuSections.querySelectorAll('[data-add]').forEach(btn=>{
    btn.addEventListener('click', ()=> changeQty(btn.dataset.add, 1));
  });
  menuSections.querySelectorAll('[data-inc]').forEach(btn=>{
    btn.addEventListener('click', ()=> changeQty(btn.dataset.inc, 1));
  });
  menuSections.querySelectorAll('[data-dec]').forEach(btn=>{
    btn.addEventListener('click', ()=> changeQty(btn.dataset.dec, -1));
  });
}

function changeQty(id, delta){
  const current = cart[id] || 0;
  const next = Math.max(0, current + delta);
  if(next === 0){ delete cart[id]; } else { cart[id] = next; }
  refreshCardQty(id);
  updateCartUI();
  if(delta > 0) showToast(`${ALL_ITEMS[id].name} добавлен в корзину`);
}

function refreshCardQty(id){
  const card = menuSections.querySelector(`.card[data-id="${id}"] .qty-slot`);
  if(!card) return;
  const qty = cart[id] || 0;
  const item = ALL_ITEMS[id];
  card.innerHTML = qty === 0
    ? `<button class="add-btn" data-add="${item.id}">+ Добавить</button>`
    : `<div class="qty-box">
         <button data-dec="${item.id}">−</button>
         <span>${qty}</span>
         <button data-inc="${item.id}">+</button>
       </div>`;
  attachMenuEvents();
}

/* ============ CART LOGIC ============ */
function getCartItems(){
  return Object.entries(cart).map(([id, qty]) => ({ ...ALL_ITEMS[id], qty }));
}
function getTotal(){
  return getCartItems().reduce((sum, it) => sum + it.price * it.qty, 0);
}
function getCount(){
  return Object.values(cart).reduce((a,b)=>a+b, 0);
}

const cartCountEl = document.getElementById('cartCount');
const floatCart = document.getElementById('floatCart');
const fcCount = document.getElementById('fcCount');
const fcTotal = document.getElementById('fcTotal');
const cartItemsWrap = document.getElementById('cartItemsWrap');
const cartFooter = document.getElementById('cartFooter');
const sumItems = document.getElementById('sumItems');
const sumTotal = document.getElementById('sumTotal');
const sumTotal2 = document.getElementById('sumTotal2');

function updateCartUI(){
  const count = getCount();
  const total = getTotal();

  if(count > 0){
    cartCountEl.style.display = 'flex';
    cartCountEl.textContent = count;
    floatCart.classList.add('show');
  } else {
    cartCountEl.style.display = 'none';
    floatCart.classList.remove('show');
  }
  fcCount.textContent = count;
  fcTotal.textContent = `${total.toLocaleString('ru-RU')} ₸ →`;

  const items = getCartItems();
  if(items.length === 0){
    cartItemsWrap.innerHTML = `
      <div class="empty-cart">
        <div class="emoji">🍗</div>
        <p>Корзина пуста.<br>Добавьте что-нибудь вкусное!</p>
      </div>`;
    cartFooter.style.display = 'none';
  } else {
    cartItemsWrap.innerHTML = items.map(it => `
      <div class="cart-item" data-id="${it.id}">
        <img src="${it.img}" alt="${it.name}">
        <div class="ci-info">
          <h4>${it.name}</h4>
          <span class="ci-price">${(it.price*it.qty).toLocaleString('ru-RU')} ₸</span>
          <div class="ci-row">
            <div class="qty-box">
              <button data-dec="${it.id}">−</button>
              <span>${it.qty}</span>
              <button data-inc="${it.id}">+</button>
            </div>
            <span class="ci-remove" data-remove="${it.id}">Удалить</span>
          </div>
        </div>
      </div>
    `).join('');
    cartFooter.style.display = 'block';

    cartItemsWrap.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click', ()=>{ changeQty(b.dataset.inc,1); }));
    cartItemsWrap.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click', ()=>{ changeQty(b.dataset.dec,-1); }));
    cartItemsWrap.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click', ()=>{
      delete cart[b.dataset.remove];
      refreshCardQty(b.dataset.remove);
      updateCartUI();
    }));
  }

  sumItems.textContent = `${total.toLocaleString('ru-RU')} ₸`;
  sumTotal.textContent = `${total.toLocaleString('ru-RU')} ₸`;
  sumTotal2.textContent = `${total.toLocaleString('ru-RU')} ₸`;
}

/* ============ DRAWER CONTROL ============ */
const overlay = document.getElementById('overlay');
const drawer = document.getElementById('drawer');
const cartStep = document.getElementById('cartStep');
const checkoutStep = document.getElementById('checkoutStep');

function openDrawer(){
  overlay.classList.add('show');
  drawer.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeDrawer(){
  overlay.classList.remove('show');
  drawer.classList.remove('show');
  document.body.style.overflow = '';
  showCartStep();
}
function showCartStep(){
  cartStep.style.display = 'block';
  checkoutStep.style.display = 'none';
}
function showCheckoutStep(){
  if(getCount() === 0) return;
  cartStep.style.display = 'none';
  checkoutStep.style.display = 'block';
}

document.getElementById('openCartBtn').addEventListener('click', openDrawer);
floatCart.addEventListener('click', openDrawer);
document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
document.getElementById('closeDrawerBtn2').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);
document.getElementById('toCheckoutBtn').addEventListener('click', showCheckoutStep);
document.getElementById('backToCartBtn').addEventListener('click', showCartStep);

/* ============ PAYMENT RADIO STYLING ============ */
document.querySelectorAll('.pay-opt').forEach(opt=>{
  opt.addEventListener('click', ()=>{
    document.querySelectorAll('.pay-opt').forEach(o=>o.classList.remove('checked'));
    opt.classList.add('checked');
    opt.querySelector('input').checked = true;
  });
});

/* ============ FORM VALIDATION ============ */
function validateField(id, condition){
  const fg = document.getElementById('fg-' + id);
  if(condition){ fg.classList.remove('invalid'); return true; }
  fg.classList.add('invalid');
  return false;
}

function validatePhone(phone){
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  return /^(\+?7|8)\d{10}$/.test(cleaned);
}

function validateForm(){
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  const nameOk = validateField('name', name.length >= 2);
  const phoneOk = validateField('phone', validatePhone(phone));
  const addressOk = validateField('address', address.length >= 5);

  return nameOk && phoneOk && addressOk;
}

/* ============ SEND ORDER TO WHATSAPP ============ */
function buildOrderMessage(){
  const items = getCartItems();
  const total = getTotal();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const comment = document.getElementById('custComment').value.trim();
  const payment = document.querySelector('input[name="pay"]:checked').value;

  let msg = `🍗 *НОВЫЙ ЗАКАЗ — Chicken Mix*\n\n`;
  msg += `*Состав заказа:*\n`;
  items.forEach(it => {
    msg += `• ${it.name} x${it.qty} — ${(it.price*it.qty).toLocaleString('ru-RU')} ₸\n`;
  });
  msg += `\n*Итого: ${total.toLocaleString('ru-RU')} ₸*\n\n`;
  msg += `👤 *Имя:* ${name}\n`;
  msg += `📞 *Телефон:* ${phone}\n`;
  msg += `📍 *Адрес доставки:* ${address}\n`;
  if(comment){ msg += `💬 *Комментарий:* ${comment}\n`; }
  msg += `💳 *Оплата:* ${payment}\n`;
  msg += `\nСпасибо за заказ! ❤️`;

  return msg;
}

document.getElementById('sendOrderBtn').addEventListener('click', ()=>{
  if(!validateForm()){
    showToast('Пожалуйста, заполните обязательные поля');
    return;
  }
  const message = buildOrderMessage();
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(url, '_blank');

  // очистка корзины после оформления
  cart = {};
  updateCartUI();
  document.querySelectorAll('.card').forEach(c => refreshCardQty(c.dataset.id));
  document.getElementById('checkoutForm').reset();
  document.querySelectorAll('.pay-opt').forEach(o=>o.classList.remove('checked'));
  document.querySelector('.pay-opt').classList.add('checked');
  closeDrawer();
  showToast('Заказ отправлен в WhatsApp! 🎉');
});

/* ============ TOAST ============ */
let toastTimeout;
function showToast(text){
  const toast = document.getElementById('toast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(()=> toast.classList.remove('show'), 2200);
}

/* ============ INIT ============ */
renderCats('all');
renderMenu('all');
updateCartUI();