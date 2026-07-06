/* ============================================================
   FORGE — Fake auth & account layer, backed by localStorage.
   No real backend: this is a front-end demo of the full flow
   (signup, login, session, nutritionist bookings, protein orders).
============================================================ */

const DB_USERS = "forge_users";
const DB_SESSION = "forge_session";
const DB_BOOKINGS = "forge_bookings";
const DB_ORDERS = "forge_orders";

function getUsers(){ return JSON.parse(localStorage.getItem(DB_USERS) || "[]"); }
function saveUsers(u){ localStorage.setItem(DB_USERS, JSON.stringify(u)); }

function getSession(){ return JSON.parse(localStorage.getItem(DB_SESSION) || "null"); }
function setSession(email){ localStorage.setItem(DB_SESSION, JSON.stringify({ email, at: Date.now() })); }
function clearSession(){ localStorage.removeItem(DB_SESSION); }
function currentUser(){
  const s = getSession();
  if(!s) return null;
  return getUsers().find(u => u.email === s.email) || null;
}

function signup({ name, email, password, goal }){
  const users = getUsers();
  if(users.find(u => u.email.toLowerCase() === email.toLowerCase())){
    return { ok:false, error:"An account with that email already exists." };
  }
  if(password.length < 6){
    return { ok:false, error:"Password must be at least 6 characters." };
  }
  users.push({ name, email, password, goal: goal || "General Fitness", joined: new Date().toISOString() });
  saveUsers(users);
  setSession(email);
  return { ok:true };
}

function login({ email, password }){
  const users = getUsers();
  const u = users.find(x => x.email.toLowerCase() === email.toLowerCase());
  if(!u) return { ok:false, error:"No account found with that email." };
  if(u.password !== password) return { ok:false, error:"Incorrect password." };
  setSession(email);
  return { ok:true };
}

function logout(){ clearSession(); window.location.href = "index.html"; }

function getBookings(){
  const all = JSON.parse(localStorage.getItem(DB_BOOKINGS) || "[]");
  const u = currentUser();
  if(!u) return [];
  return all.filter(b => b.userEmail === u.email);
}
function addBooking(nutritionistId, nutritionistName, price){
  const all = JSON.parse(localStorage.getItem(DB_BOOKINGS) || "[]");
  const u = currentUser();
  if(!u) return false;
  all.push({
    userEmail: u.email, nutritionistId, nutritionistName, price,
    date: new Date(Date.now() + 3*24*3600*1000).toISOString(),
    status: "Confirmed"
  });
  localStorage.setItem(DB_BOOKINGS, JSON.stringify(all));
  return true;
}

function getOrders(){
  const all = JSON.parse(localStorage.getItem(DB_ORDERS) || "[]");
  const u = currentUser();
  if(!u) return [];
  return all.filter(o => o.userEmail === u.email);
}
function addOrder(itemName, price){
  const all = JSON.parse(localStorage.getItem(DB_ORDERS) || "[]");
  const u = currentUser();
  if(!u) return false;
  all.push({ userEmail: u.email, itemName, price, date: new Date().toISOString() });
  localStorage.setItem(DB_ORDERS, JSON.stringify(all));
  return true;
}

/* Require login for an action; if not logged in, remember intent & redirect */
function requireAuth(redirectBackTo){
  if(currentUser()) return true;
  sessionStorage.setItem("forge_redirect", redirectBackTo || window.location.href);
  window.location.href = "login.html";
  return false;
}
