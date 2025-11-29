
const RECIPES = [
  {id:1, name:"Pasta Alfredo", img:"https://media.istockphoto.com/id/506916161/photo/homemade-fettucini-aflredo-pasta.jpg?s=612x612&w=0&k=20&c=Pa3dwlsqnPfOKgldMXuHVy5Aqmtbp8wThbj6V_4u5us=", category:"Lunch", ingredients:"Pasta, Cream, Butter, Parmesan", steps:["Boil pasta","Make sauce","Mix & serve"], price:200},
  {id:2, name:"Veg Sandwich", img:"https://media.istockphoto.com/id/1084812732/photo/paneer-bhurji-sandwich-is-a-tasty-paneer-based-dish-made-with-cottage-cheese-served-with.jpg?s=612x612&w=0&k=20&c=-DueaRzI5PWf3t-_IHOq9hoBqGiWBYu48oBH019T9mQ=", category:"Breakfast", ingredients:"Bread, Veggies, Mayo", steps:["Toast bread","Add filling","Serve"], price:120},
  {id:3, name:"Chicken Curry", img:"https://feastwithsafiya.com/wp-content/uploads/2022/03/chicken-curry-recipe.jpg", category:"Dinner", ingredients:"Chicken, Spices, Onion, Tomato", steps:["Marinate","Cook masala","Add chicken"], price:250},
  {id:4, name:"Chocolate Cake", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiOYoj__ybaJeP3JxRZCoepR9w5bpcPrDVNA&s", category:"Dessert", ingredients:"Flour, Cocoa, Sugar, Eggs", steps:["Mix batter","Bake","Cool & frost"], price:300},
  {id:5, name:"Fried Rice", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNPwIjsEARR3sI92Eeqao0gv_edGHlNUarfg&s", category:"Lunch", ingredients:"Rice, Veggies, Soy Sauce", steps:["Cook rice","Stir-fry veggies","Add rice & sauce"], price:160},
  {id:6, name:"Momos", img:"https://cdn1.foodviva.com/static-content/food-images/snacks-recipes/veg-momos/veg-momos.jpg", category:"Dinner", ingredients:"Flour, Veg/Chicken", steps:["Make dough","Stuff & steam","Serve with sauce"], price:90},
  {id:7, name:"Masala Dosa", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi0Mi5gYVG04bU5vJw4no3MU8RUCiA1FLqkA&s", category:"Breakfast", ingredients:"Rice, Potato masala", steps:["Prepare batter","Make masala","Spread dosa"], price:110},
  {id:8, name:"Grilled Chicken", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDmWbNnS-z33Pp5CCVfk7s9DlYYLX1ZaeZiw&s", category:"Dinner", ingredients:"Chicken, Herbs", steps:["Marinate","Grill until done"], price:350},
  {id:9, name:"Noodles", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVPvcZIxeA9bZukK18CymY32OqFUTVbkKXgQ&s", category:"Lunch", ingredients:"Noodles, Veggies", steps:["Boil noodles","Stir-fry veggies","Toss together"], price:140},
  {id:10, name:"Pizza Margherita", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZk4UPpIsuM1lvkV36tCE20R199V3iRx9FFQ&s", category:"Dinner", ingredients:"Dough, Cheese, Tomato", steps:["Prepare dough","Top & bake"], price:280},
  {id:11, name:"Ice Cream Cup", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_ORcA59xc2qHS8Ne01nZuwj6jrJOp7FF9aw&s", category:"Dessert", ingredients:"Milk, Sugar, Flavors", steps:["Mix","Churn","Freeze"], price:70},
  {id:12, name:"Burger Deluxe", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl11efQImVZC4ZFm1A_6DjR3gmrxcIs88Dbw&s", category:"Lunch", ingredients:"Bun, Patty, Cheese", steps:["Grill patty","Assemble burger"], price:180}
];

let CART = JSON.parse(localStorage.getItem('cart_v1')) || []; // [{id, qty}]
let FAVORITES = JSON.parse(localStorage.getItem('fav_v1')) || []; // recipe ids
let USERS = JSON.parse(localStorage.getItem('users_v1')) || []; // {name,email,pass}
let CURRENT_USER = JSON.parse(localStorage.getItem('current_user_v1')) || null;
let ORDERS = JSON.parse(localStorage.getItem('orders_v1')) || []; // saved orders
let THEME = localStorage.getItem('theme_v1') || 'light';


const recipeGrid = document.getElementById('recipe-grid');
const searchBox = document.getElementById('search-box');
const clearSearch = document.getElementById('clear-search');
const categories = document.getElementById('categories');
const cartCount = document.getElementById('cart-count');

const detailsModalBack = document.getElementById('details-modal-back');
const detailsModal = document.getElementById('details-modal');
const detailsTitle = document.getElementById('details-title');
const detailsImg = document.getElementById('details-img');
const detailsIngredients = document.getElementById('details-ingredients');
const detailsSteps = document.getElementById('details-steps');
const detailsFav = document.getElementById('details-fav');
const detailsAdd = document.getElementById('details-add');
const detailsClose = document.getElementById('details-close');

const authOpen = document.getElementById('auth-open');
const authModalBack = document.getElementById('auth-modal-back');
const authModal = document.getElementById('auth-modal');
const authClose = document.getElementById('auth-close');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const toSignup = document.getElementById('to-signup');
const toLogin = document.getElementById('to-login');

const darkToggle = document.getElementById('dark-toggle');

const cartOpen = document.getElementById('cart-open');
const cartView = document.getElementById('cart-view');
const mainView = document.getElementById('main-view');
const cartList = document.getElementById('cart-list');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const backToMain = document.getElementById('back-to-main');

const orderView = document.getElementById('order-view');
const orderForm = document.getElementById('order-form');
const orderName = document.getElementById('order-name');
const orderPhone = document.getElementById('order-phone');
const orderAddress = document.getElementById('order-address');
const orderTime = document.getElementById('order-time');
const orderBack = document.getElementById('order-back');

const ordersOpen = document.getElementById('orders-open');
const ordersView = document.getElementById('orders-view');
const ordersList = document.getElementById('orders-list');
const ordersBack = document.getElementById('orders-back');

const toast = document.getElementById('toast');


function saveState(){
  localStorage.setItem('cart_v1', JSON.stringify(CART));
  localStorage.setItem('fav_v1', JSON.stringify(FAVORITES));
  localStorage.setItem('users_v1', JSON.stringify(USERS));
  localStorage.setItem('orders_v1', JSON.stringify(ORDERS));
  localStorage.setItem('current_user_v1', JSON.stringify(CURRENT_USER));
  localStorage.setItem('theme_v1', THEME);
}
function formatPrice(n){ return '₹' + Number(n).toFixed(0) }


function applyTheme(){
  document.documentElement.setAttribute('data-theme', THEME === 'dark' ? 'dark' : 'light');
  darkToggle.textContent = THEME === 'dark' ? 'Light' : 'Dark';
}
darkToggle.addEventListener('click', ()=>{
  THEME = THEME === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
});
applyTheme();


let ACTIVE_CAT = 'All';
function renderGrid(list){
  recipeGrid.innerHTML = '';
  list.forEach(r => {
    const inFav = FAVORITES.includes(r.id);
    const div = document.createElement('div');
    div.className = 'card fade-in';
    div.innerHTML = `
      <img src="${r.img}" alt="${r.name}" />
      <div style="display:flex; align-items:center; justify-content:space-between">
        <h4>${r.name}</h4>
        <div class="muted">${formatPrice(r.price)}</div>
      </div>
      <div class="muted">${r.category} • ${r.ingredients}</div>
      <div class="row actions">
        <button class="small" data-action="details" data-id="${r.id}">Details</button>
        <button class="small" data-action="fav" data-id="${r.id}" style="background:${inFav? 'var(--accent)' : 'transparent'}; color:${inFav? 'white':'var(--text)'}; border:${inFav? 'none':'1px solid rgba(0,0,0,0.08)'}">❤</button>
        <div style="flex:1"></div>
        <button class="buy small" data-action="add" data-id="${r.id}">Add to Cart</button>
      </div>
    `;
    recipeGrid.appendChild(div);
  });
}


function filterAndRender(){
  let term = (searchBox.value || '').toLowerCase().trim();
  let filtered = RECIPES.filter(r => {
    if(ACTIVE_CAT !== 'All' && r.category !== ACTIVE_CAT) return false;
    if(!term) return true;
    return r.name.toLowerCase().includes(term) || r.ingredients.toLowerCase().includes(term);
  });
  renderGrid(filtered);

categories.addEventListener('click', (e)=>{
  const btn = e.target.closest('.cat-btn');
  if(!btn) return;
  [...categories.querySelectorAll('.cat-btn')].forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  ACTIVE_CAT = btn.dataset.cat;
  filterAndRender();
});
}
searchBox.addEventListener('input', ()=>{
  clearSearch.style.display = searchBox.value ? 'inline-block' : 'none';
  filterAndRender();
});
clearSearch.addEventListener('click', ()=>{
  searchBox.value=''; clearSearch.style.display='none'; filterAndRender();
});


recipeGrid.addEventListener('click', (e)=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  const action = btn.dataset.action;
  const id = Number(btn.dataset.id);
  if(action === 'details') openDetails(id);
  if(action === 'fav') toggleFav(id);
  if(action === 'add') addToCart(id, 1);
});


function openDetails(id){
  const r = RECIPES.find(x=>x.id===id);
  if(!r) return;
  detailsTitle.textContent = r.name;
  detailsImg.src = r.img;
  detailsIngredients.textContent = r.ingredients;
  detailsSteps.innerHTML = r.steps.map(s => `<li>${s}</li>`).join('');
  detailsFav.dataset.id = id;
  detailsAdd.dataset.id = id;
  detailsModalBack.classList.add('show');
  detailsModal.classList.add('show');
}
detailsClose.addEventListener('click', closeDetails);
detailsModalBack.addEventListener('click', (e)=>{ if(e.target === detailsModalBack) closeDetails()});
function closeDetails(){
  detailsModalBack.classList.remove('show');
  detailsModal.classList.remove('show');
}
detailsFav.addEventListener('click', (e)=>{
  const id = Number(e.target.dataset.id);
  toggleFav(id);
  
  e.target.style.background = FAVORITES.includes(id) ? 'var(--accent)' : '';
});
detailsAdd.addEventListener('click', (e)=>{
  addToCart(Number(e.target.dataset.id), 1);
  closeDetails();
});


function toggleFav(id){
  if(FAVORITES.includes(id)){
    FAVORITES = FAVORITES.filter(x=>x!==id);
  } else {
    FAVORITES.push(id);
  }
  saveState();
  filterAndRender();
}


function addToCart(id, qty=1){
  const existing = CART.find(c=>c.id===id);
  if(existing) existing.qty += qty;
  else CART.push({id, qty});
  saveState();
  updateCartCount();
  showToast(`${RECIPES.find(r=>r.id===id).name} added to cart`);
  flashCartBadge();
}
function updateCartCount(){
  const total = CART.reduce((s,i)=>s+i.qty,0);
  cartCount.textContent = total;
}
function flashCartBadge(){
  cartCount.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:300});
}


function openCart(){
  mainView.classList.add('hidden');
  ordersView.classList.add('hidden');
  orderView.classList.add('hidden');
  cartView.classList.remove('hidden');

  renderCartList();
}
cartOpen.addEventListener('click', openCart);
backToMain.addEventListener('click', ()=>{ showMain() });

function renderCartList(){
  cartList.innerHTML = '';
  if(CART.length===0){
    cartList.innerHTML = '<div class="muted">Your cart is empty — add some tasty recipes!</div>';
    cartTotal.textContent = formatPrice(0);
    return;
  }
  let total=0;
  CART.forEach(item=>{
    const r = RECIPES.find(x=>x.id===item.id);
    const el = document.createElement('div');
    el.className='cart-item';
    el.innerHTML = `
      <img src="${r.img}" />
      <div style="flex:1">
        <div style="display:flex; gap:8px; align-items:center; justify-content:space-between">
          <div><strong>${r.name}</strong><div class="muted">${r.category}</div></div>
          <div class="muted">${formatPrice(r.price)}</div>
        </div>
        <div style="display:flex; gap:8px; margin-top:8px; align-items:center">
          <div class="qty">
            <button data-action="dec" data-id="${r.id}">−</button>
            <div style="padding:6px 10px; border-radius:6px; border:1px solid rgba(0,0,0,0.06)">${item.qty}</div>
            <button data-action="inc" data-id="${r.id}">+</button>
          </div>
          <button class="small" data-action="remove" data-id="${r.id}">Remove</button>
        </div>
      </div>
    `;
    cartList.appendChild(el);
    total += r.price * item.qty;
  });
  cartTotal.textContent = formatPrice(total);
}


cartList.addEventListener('click', (e)=>{
  const b = e.target.closest('button');
  if(!b) return;
  const action = b.dataset.action; const id = Number(b.dataset.id);
  if(action==='inc'){ changeQty(id, +1) }
  if(action==='dec'){ changeQty(id, -1) }
  if(action==='remove'){ removeFromCart(id) }
});
function changeQty(id, delta){
  const it = CART.find(x=>x.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty <= 0) CART = CART.filter(x=>x.id!==id);
  saveState();
  renderCartList();
  updateCartCount();
}
function removeFromCart(id){
  CART = CART.filter(x=>x.id!==id);
  saveState();
  renderCartList();
  updateCartCount();
}


checkoutBtn.addEventListener('click', ()=>{
  if(CART.length===0){ alert("Cart empty"); return; }
  cartView.classList.add('hidden');
  orderView.classList.remove('hidden');
  
  if(CURRENT_USER) orderName.value = CURRENT_USER.name || '';
});


orderBack.addEventListener('click', ()=>{
  orderView.classList.add('hidden');
  cartView.classList.remove('hidden');
});


orderForm.addEventListener('submit', (e)=>{
  e.preventDefault();

  const now = new Date();
  const items = CART.map(ci=>{
    const r = RECIPES.find(x=>x.id===ci.id);
    return { id:r.id, name:r.name, qty:ci.qty, price:r.price }
  });
  const total = items.reduce((s,i)=>s+i.qty*i.price,0);
  const ord = {
    id: 'ORD' + (Math.random().toString(36).slice(2,9)).toUpperCase(),
    user: CURRENT_USER ? CURRENT_USER.email : (orderName.value || 'Guest'),
    name: orderName.value,
    phone: orderPhone.value,
    address: orderAddress.value,
    time: orderTime.value,
    items, total, date: now.toISOString()
  };
  ORDERS.unshift(ord);
  
  CART = [];
  saveState();
  updateCartCount();
  showToast('Order Confirmed! ' + ord.id);
  orderView.classList.add('hidden');
  showOrders();
});


ordersOpen.addEventListener('click', showOrders);
ordersBack.addEventListener('click', ()=>{ showMain(); });

function showOrders(){
  mainView.classList.add('hidden');
  cartView.classList.add('hidden');
  orderView.classList.add('hidden');
  ordersView.classList.remove('hidden');
  ordersList.innerHTML = '';
  if(ORDERS.length===0){ ordersList.innerHTML = '<div class="muted">No orders yet.</div>'; return; }
  ORDERS.forEach(o=>{
    const div = document.createElement('div');
    div.className='card';
    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center">
        <div>
          <strong>${o.id}</strong>
          <div class="muted">${new Date(o.date).toLocaleString()} • ${o.name}</div>
        </div>
        <div style="text-align:right">
          <div class="muted">${o.items.length} items</div>
          <div style="font-weight:700">${formatPrice(o.total)}</div>
        </div>
      </div>
      <div style="margin-top:8px" class="muted">${o.address}</div>
    `;
    ordersList.appendChild(div);
  });
}

authOpen.addEventListener('click', ()=>{ openAuth() });
authClose.addEventListener('click', ()=>{ closeAuth() });
toSignup.addEventListener('click', ()=>{ showSignup() });
toLogin.addEventListener('click', ()=>{ showLogin() });

function openAuth(){ authModalBack.classList.add('show'); authModal.classList.add('show'); showLogin(); }
function closeAuth(){ authModalBack.classList.remove('show'); authModal.classList.remove('show'); }

function showLogin(){
  document.getElementById('auth-title').textContent = 'Login';
  loginForm.classList.remove('hidden'); signupForm.classList.add('hidden');
}
function showSignup(){
  document.getElementById('auth-title').textContent = 'Signup';
  loginForm.classList.add('hidden'); signupForm.classList.remove('hidden');
}


loginForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  const user = USERS.find(u=>u.email === email && u.pass === pass);
  if(user){
    CURRENT_USER = { name:user.name, email:user.email };
    saveState();
    closeAuth();
    showToast('Welcome back, ' + user.name);
  } else {
    alert('Invalid credentials');
  }
});
signupForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass = document.getElementById('signup-pass').value;
  if(USERS.some(u=>u.email===email)){ alert('Email already used'); return; }
  USERS.push({name, email, pass});
  CURRENT_USER = {name, email};
  saveState();
  closeAuth();
  showToast('Signed up as ' + name);
});


function showMain(){
  mainView.classList.remove('hidden');
  cartView.classList.add('hidden');
  orderView.classList.add('hidden');
  ordersView.classList.add('hidden');
  filterAndRender();
}
function showToast(txt){
  toast.textContent = txt;
  toast.classList.add('show');
  setTimeout(()=> toast.classList.remove('show'), 2600);
}


function initial(){
  applyTheme();
  updateCartCount();
  filterAndRender();

}
initial();


authModalBack.addEventListener('click', (e)=>{ if(e.target===authModalBack) closeAuth() });

document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ closeDetails(); closeAuth(); }});
