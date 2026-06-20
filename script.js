// =============================================
// BusGo - Bus Booking System - script.js
// =============================================

// --- BUS DATA (Dummy) ---
const BUS_DATA = [
  { id:"BUS001", name:"Shivneri Express", operator:"MSRTC", types:["AC","Sleeper"], departure:"06:00 AM", arrival:"09:30 AM", duration:"3h 30m", price:450, totalSeats:40, availableSeats:18, rating:4.5, amenities:["WiFi","Charging","Water Bottle","Blanket"], bookedSeats:[2,5,8,11,15,19,23,24,31,38], ladiesSeats:[1,3,37,39] },
  { id:"BUS002", name:"Rajdhani Travels", operator:"Raj Travels Pvt Ltd", types:["AC"], departure:"08:30 AM", arrival:"12:45 PM", duration:"4h 15m", price:380, totalSeats:40, availableSeats:25, rating:4.2, amenities:["Charging","Water Bottle","Snacks"], bookedSeats:[4,9,14,20,27,33], ladiesSeats:[1,2,39,40] },
  { id:"BUS003", name:"Greenline Volvo", operator:"Greenline Bus Services", types:["AC","Sleeper"], departure:"10:00 PM", arrival:"06:00 AM", duration:"8h 0m", price:850, totalSeats:36, availableSeats:8, rating:4.8, amenities:["WiFi","Charging","Blanket","Pillow","Meals"], bookedSeats:[3,6,7,10,12,16,18,21,22,25,28,29,30,34,35,36,4,13,17,26], ladiesSeats:[1,2] },
  { id:"BUS004", name:"City Connect", operator:"City Connect Tours", types:["Non-AC"], departure:"02:00 PM", arrival:"06:30 PM", duration:"4h 30m", price:220, totalSeats:42, availableSeats:32, rating:3.8, amenities:["Charging"], bookedSeats:[5,10,15,20,25,30,35,40,42], ladiesSeats:[1,2,3] },
  { id:"BUS005", name:"Royal Rider Premium", operator:"Royal Rider Pvt Ltd", types:["AC"], departure:"11:30 PM", arrival:"05:30 AM", duration:"6h 0m", price:650, totalSeats:40, availableSeats:15, rating:4.6, amenities:["WiFi","Charging","Blanket","Water Bottle"], bookedSeats:[6,11,16,21,26,31,36,7,12,17,22,27,32,37,38], ladiesSeats:[1,2,39,40] },
  { id:"BUS006", name:"Sadhana Deluxe", operator:"Sadhana Tours", types:["Non-AC"], departure:"07:00 AM", arrival:"11:00 AM", duration:"4h 0m", price:180, totalSeats:45, availableSeats:38, rating:3.5, amenities:[], bookedSeats:[10,20,30,40,45,8,15], ladiesSeats:[1,2,3,4] },
  { id:"BUS007", name:"KPN Travels", operator:"KPN Travels Ltd", types:["AC","Sleeper"], departure:"09:00 PM", arrival:"06:00 AM", duration:"9h 0m", price:920, totalSeats:36, availableSeats:12, rating:4.7, amenities:["WiFi","Charging","Blanket","Pillow","Water Bottle"], bookedSeats:[5,9,13,17,21,25,29,33,6,10,14,18,22,26,30,34,7,11,15,19,23,27,31,35], ladiesSeats:[1,2,35,36] }
];

// --- STATE ---
let state = {
  searchResults:[], selectedBus:null, selectedSeats:[],
  pricePerSeat:0, passengerDetails:[], contactInfo:{},
  currentBooking:null, filterType:"all", fromCity:"", toCity:"", travelDate:""
};

// --- DOM ---
const fromCityEl     = document.getElementById("fromCity");
const toCityEl       = document.getElementById("toCity");
const travelDateEl   = document.getElementById("travelDate");
const searchBtn      = document.getElementById("searchBtn");
const swapBtn        = document.getElementById("swapBtn");
const busList        = document.getElementById("busList");
const resultsSection = document.getElementById("results-section");
const resultsTitle   = document.getElementById("resultsTitle");
const resultsCount   = document.getElementById("resultsCount");
const sortSelect     = document.getElementById("sortSelect");
const seatModal      = document.getElementById("seatModal");
const passengerModal = document.getElementById("passengerModal");
const summaryModal   = document.getElementById("summaryModal");
const bookingsModal  = document.getElementById("bookingsModal");
const seatBusName    = document.getElementById("seatBusName");
const seatBusRoute   = document.getElementById("seatBusRoute");
const seatGrid       = document.getElementById("seatGrid");
const selectedSeatsList = document.getElementById("selectedSeatsList");
const totalPriceDisplay = document.getElementById("totalPriceDisplay");
const proceedBtn     = document.getElementById("proceedBtn");
const passengerForms = document.getElementById("passengerForms");
const passengerRoute = document.getElementById("passengerRoute");
const passengerDate  = document.getElementById("passengerDate");
const passengerBus   = document.getElementById("passengerBus");
const passengerSeats = document.getElementById("passengerSeats");
const contactEmail   = document.getElementById("contactEmail");
const contactPhone   = document.getElementById("contactPhone");
const confirmBookingBtn = document.getElementById("confirmBookingBtn");
const summaryBody    = document.getElementById("summaryBody");
const downloadTicketBtn = document.getElementById("downloadTicketBtn");
const newBookingBtn  = document.getElementById("newBookingBtn");
const myBookingsBtn  = document.getElementById("myBookingsBtn");
const myBookingsList = document.getElementById("myBookingsList");
const printTicket    = document.getElementById("printTicket");
const ticketContent  = document.getElementById("ticketContent");
const toastEl        = document.getElementById("toast");
const filterBtns     = document.querySelectorAll(".filter-btn");
const routeChips     = document.querySelectorAll(".route-chip");

// --- INIT ---
(function init() {
  travelDateEl.value = new Date().toISOString().split("T")[0];
  searchBtn.addEventListener("click", handleSearch);
  swapBtn.addEventListener("click", swapCities);
  sortSelect.addEventListener("change", applySortFilter);
  proceedBtn.addEventListener("click", openPassengerModal);
  confirmBookingBtn.addEventListener("click", handleConfirmBooking);
  downloadTicketBtn.addEventListener("click", downloadTicket);
  newBookingBtn.addEventListener("click", startNewBooking);
  myBookingsBtn.addEventListener("click", openMyBookings);
  document.getElementById("closeSeatModal").addEventListener("click", () => closeModal(seatModal));
  document.getElementById("closePassengerModal").addEventListener("click", () => closeModal(passengerModal));
  document.getElementById("closeBookingsModal").addEventListener("click", () => closeModal(bookingsModal));
  [seatModal,passengerModal,summaryModal,bookingsModal].forEach(m => {
    m.addEventListener("click", e => { if(e.target===m) closeModal(m); });
  });
  routeChips.forEach(chip => {
    chip.addEventListener("click", () => {
      fromCityEl.value = chip.getAttribute("data-from");
      toCityEl.value   = chip.getAttribute("data-to");
      handleSearch();
    });
  });
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filterType = btn.getAttribute("data-filter");
      applySortFilter();
    });
  });
})();

// --- SEARCH ---
function handleSearch() {
  const from = fromCityEl.value.trim();
  const to   = toCityEl.value.trim();
  const date = travelDateEl.value;
  if (!from) { showToast("⚠️ Please select a departure city","warning"); return; }
  if (!to)   { showToast("⚠️ Please select a destination city","warning"); return; }
  if (from===to) { showToast("⚠️ From and To cities cannot be the same!","error"); return; }
  if (!date) { showToast("⚠️ Please select a travel date","warning"); return; }
  state.fromCity=from; state.toCity=to; state.travelDate=date;
  state.searchResults = [...BUS_DATA];
  resultsTitle.textContent = `${from}  →  ${to}`;
  resultsSection.classList.remove("hidden");
  state.filterType="all";
  filterBtns.forEach(b => b.classList.remove("active"));
  filterBtns[0].classList.add("active");
  applySortFilter();
  resultsSection.scrollIntoView({behavior:"smooth",block:"start"});
  showToast(`✅ Found ${BUS_DATA.length} buses for ${from} → ${to}`);
}

// --- FILTER & SORT ---
function applySortFilter() {
  let buses = [...state.searchResults];
  if (state.filterType !== "all") {
    buses = buses.filter(b => b.types.some(t => t.toLowerCase().includes(state.filterType.toLowerCase())));
  }
  const sortVal = sortSelect.value;
  if (sortVal==="price-low")  buses.sort((a,b) => a.price-b.price);
  if (sortVal==="price-high") buses.sort((a,b) => b.price-a.price);
  if (sortVal==="duration")   buses.sort((a,b) => {
    const toMins = d => { const[h,m]=d.split("h "); return parseInt(h)*60+parseInt(m); };
    return toMins(a.duration)-toMins(b.duration);
  });
  resultsCount.textContent = `${buses.length} buses found`;
  renderBusList(buses);
}

// --- RENDER BUS CARDS ---
function renderBusList(buses) {
  busList.innerHTML = "";
  if (buses.length===0) {
    busList.innerHTML=`<div style="text-align:center;padding:60px;color:var(--text-muted);"><div style="font-size:48px;margin-bottom:16px;">🔍</div><p>No buses found.</p></div>`;
    return;
  }
  buses.forEach((bus,i) => {
    const card = document.createElement("div");
    card.className="bus-card";
    card.style.animationDelay=`${i*0.08}s`;
    let seatClass="good";
    if(bus.availableSeats<=5) seatClass="low";
    if(bus.availableSeats===0) seatClass="full";
    const tagHtml = bus.types.map(t=>`<span class="bus-tag ${t.toLowerCase().replace("-","")}">${t}</span>`).join("");
    const amenityIcons = {"WiFi":"📶","Charging":"🔌","Water Bottle":"💧","Blanket":"🛏️","Pillow":"🛏️","Meals":"🍱","Snacks":"🍿"};
    const amenityHtml = bus.amenities.slice(0,4).map(a=>`<span class="amenity">${amenityIcons[a]||"✔"} ${a}</span>`).join("");
    card.innerHTML = `
      <div class="bus-name-block">
        <div class="bus-name">${bus.name}</div>
        <div style="color:var(--text-muted);font-size:12px;margin-bottom:8px;">${bus.operator}</div>
        <div class="bus-tags">${tagHtml}</div>
        <div class="amenities">${amenityHtml}</div>
      </div>
      <div class="time-block">
        <div class="time-main">${bus.departure}</div>
        <div class="time-sub">${state.fromCity}</div>
      </div>
      <div class="duration-block">
        <div class="duration-line"><span class="duration-time">${bus.duration}</span></div>
        <div style="text-align:center;margin-top:4px;font-size:20px;">🚌</div>
      </div>
      <div class="time-block">
        <div class="time-main">${bus.arrival}</div>
        <div class="time-sub">${state.toCity}</div>
      </div>
      <div class="seats-price-block">
        <div class="seat-avail ${seatClass}">
          ${seatClass==="full"?"⛔ Sold Out":seatClass==="low"?`⚠️ Only ${bus.availableSeats} left`:`✅ ${bus.availableSeats} seats`}
        </div>
        <div class="rating">⭐ ${bus.rating}</div>
      </div>
      <div class="book-btn-col">
        <div class="bus-price">₹${bus.price}<span>/seat</span></div>
        <button class="book-now-btn" onclick="openSeatModal('${bus.id}')" ${bus.availableSeats===0?"disabled":""}>
          View Seats 💺
        </button>
      </div>`;
    busList.appendChild(card);
  });
}

// --- SEAT MAP ---
function openSeatModal(busId) {
  const bus = BUS_DATA.find(b=>b.id===busId);
  if(!bus) return;
  state.selectedBus=bus; state.selectedSeats=[]; state.pricePerSeat=bus.price;
  seatBusName.textContent=bus.name;
  seatBusRoute.textContent=`${state.fromCity} → ${state.toCity} | ${state.travelDate}`;
  renderSeatGrid(bus);
  updateSeatInfo();
  openModal(seatModal);
}

function renderSeatGrid(bus) {
  seatGrid.innerHTML="";
  const ROWS = Math.ceil(bus.totalSeats/4);
  for(let row=0;row<ROWS;row++) {
    const rowDiv=document.createElement("div");
    rowDiv.className="seat-row";
    for(let col=0;col<5;col++) {
      if(col===2) { const aisle=document.createElement("div"); aisle.className="seat-aisle"; rowDiv.appendChild(aisle); continue; }
      const seatNum = row*4+(col<2?col+1:col);
      if(seatNum>bus.totalSeats) { rowDiv.appendChild(document.createElement("div")); continue; }
      const seatEl=document.createElement("div");
      seatEl.className="seat";
      seatEl.setAttribute("data-num",seatNum);
      if(bus.bookedSeats.includes(seatNum)) {
        seatEl.classList.add("booked");
        seatEl.title=`Seat ${seatNum} — Booked`;
      } else if(bus.ladiesSeats.includes(seatNum)) {
        seatEl.classList.add("ladies");
        seatEl.title=`Seat ${seatNum} — Ladies`;
        seatEl.addEventListener("click",toggleSeat);
      } else {
        seatEl.classList.add("available");
        seatEl.title=`Seat ${seatNum} — Available`;
        seatEl.addEventListener("click",toggleSeat);
      }
      seatEl.innerHTML=`<span style="font-size:9px;font-weight:700;">${seatNum}</span>`;
      rowDiv.appendChild(seatEl);
    }
    seatGrid.appendChild(rowDiv);
  }
}

function toggleSeat(e) {
  const seat=e.currentTarget;
  const num=parseInt(seat.getAttribute("data-num"));
  const isLadies=state.selectedBus.ladiesSeats.includes(num);
  if(seat.classList.contains("selected")) {
    seat.classList.remove("selected");
    seat.classList.add(isLadies?"ladies":"available");
    state.selectedSeats=state.selectedSeats.filter(s=>s!==num);
  } else {
    if(state.selectedSeats.length>=6) { showToast("⚠️ Max 6 seats at once","warning"); return; }
    seat.classList.remove("available","ladies");
    seat.classList.add("selected");
    state.selectedSeats.push(num);
    state.selectedSeats.sort((a,b)=>a-b);
  }
  updateSeatInfo();
}

function updateSeatInfo() {
  const count=state.selectedSeats.length;
  selectedSeatsList.textContent=count>0?state.selectedSeats.join(", "):"None";
  totalPriceDisplay.textContent=`₹${count*state.pricePerSeat}`;
  proceedBtn.disabled=count===0;
}

// --- PASSENGER MODAL ---
function openPassengerModal() {
  if(state.selectedSeats.length===0) return;
  passengerRoute.textContent=`${state.fromCity} → ${state.toCity}`;
  passengerDate.textContent=state.travelDate;
  passengerBus.textContent=state.selectedBus.name;
  passengerSeats.textContent=`Seats: ${state.selectedSeats.join(", ")}`;
  passengerForms.innerHTML="";
  state.selectedSeats.forEach((seatNum,i)=>{
    const div=document.createElement("div");
    div.className="passenger-form";
    div.innerHTML=`
      <h4>Passenger ${i+1} — Seat ${seatNum}</h4>
      <div class="form-row">
        <div class="form-group"><label>Full Name *</label><input type="text" id="pName${i}" placeholder="Enter full name"/></div>
        <div class="form-group"><label>Age *</label><input type="number" id="pAge${i}" placeholder="Age" min="1" max="120"/></div>
      </div>
      <div class="form-row" style="margin-top:12px;">
        <div class="form-group"><label>Gender *</label><select id="pGender${i}"><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></div>
        <div class="form-group"><label>ID Proof</label><select id="pId${i}"><option value="">Optional</option><option>Aadhaar Card</option><option>PAN Card</option><option>Passport</option><option>Driving Licence</option></select></div>
      </div>`;
    passengerForms.appendChild(div);
  });
  contactEmail.value=""; contactPhone.value="";
  closeModal(seatModal);
  openModal(passengerModal);
}

// --- CONFIRM BOOKING ---
function handleConfirmBooking() {
  const passengers=[]; let valid=true;
  state.selectedSeats.forEach((seatNum,i)=>{
    const name=document.getElementById(`pName${i}`).value.trim();
    const age=document.getElementById(`pAge${i}`).value.trim();
    const gender=document.getElementById(`pGender${i}`).value;
    const idType=document.getElementById(`pId${i}`).value;
    if(!name||!age||!gender) { showToast(`⚠️ Fill all fields for Passenger ${i+1}`,"error"); valid=false; return; }
    passengers.push({seatNum,name,age,gender,idType});
  });
  if(!valid) return;
  const email=contactEmail.value.trim();
  const phone=contactPhone.value.trim();
  if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast("⚠️ Enter a valid email","error"); return; }
  if(!phone||phone.length<10) { showToast("⚠️ Enter a valid mobile number","error"); return; }
  state.passengerDetails=passengers;
  state.contactInfo={email,phone};
  const pnr=generatePNR();
  const totalAmount=state.selectedSeats.length*state.pricePerSeat;
  state.currentBooking={
    pnr, busId:state.selectedBus.id, busName:state.selectedBus.name, operator:state.selectedBus.operator,
    from:state.fromCity, to:state.toCity, date:state.travelDate,
    departure:state.selectedBus.departure, arrival:state.selectedBus.arrival,
    seats:[...state.selectedSeats], passengers:[...passengers],
    contact:{...state.contactInfo}, totalAmount, bookedAt:new Date().toISOString(), status:"Confirmed"
  };
  saveBooking(state.currentBooking);
  closeModal(passengerModal);
  showBookingSummary(state.currentBooking);
}

// --- BOOKING SUMMARY ---
function showBookingSummary(b) {
  summaryBody.innerHTML=`
    <div class="pnr-badge"><div class="pnr-label">Booking Reference (PNR)</div><div class="pnr-number">${b.pnr}</div></div>
    <div class="ticket-detail-row"><span class="td-label">🛣️ Route</span><span class="td-value">${b.from} → ${b.to}</span></div>
    <div class="ticket-detail-row"><span class="td-label">🚌 Bus</span><span class="td-value">${b.busName}</span></div>
    <div class="ticket-detail-row"><span class="td-label">📅 Date</span><span class="td-value">${formatDate(b.date)}</span></div>
    <div class="ticket-detail-row"><span class="td-label">⏰ Time</span><span class="td-value">${b.departure} → ${b.arrival}</span></div>
    <div class="ticket-detail-row"><span class="td-label">💺 Seats</span><span class="td-value">${b.seats.join(", ")}</span></div>
    <div class="ticket-detail-row"><span class="td-label">👥 Passengers</span><span class="td-value">${b.passengers.map(p=>p.name).join(", ")}</span></div>
    <div class="ticket-detail-row"><span class="td-label">📧 Email</span><span class="td-value">${b.contact.email}</span></div>
    <div class="ticket-detail-row"><span class="td-label">💰 Total Paid</span><span class="td-value highlight">₹${b.totalAmount}</span></div>`;
  openModal(summaryModal);
}

// --- DOWNLOAD TICKET ---
function downloadTicket() {
  const b=state.currentBooking; if(!b) return;
  ticketContent.innerHTML=`
    <div class="print-pnr"><div style="font-size:13px;color:#666;margin-bottom:4px;">Booking Reference</div><div class="print-pnr-num">${b.pnr}</div></div>
    <div class="print-row"><span class="print-row-label">Route</span><span class="print-row-value">${b.from} → ${b.to}</span></div>
    <div class="print-row"><span class="print-row-label">Bus</span><span class="print-row-value">${b.busName}</span></div>
    <div class="print-row"><span class="print-row-label">Date</span><span class="print-row-value">${formatDate(b.date)}</span></div>
    <div class="print-row"><span class="print-row-label">Departure</span><span class="print-row-value">${b.departure}</span></div>
    <div class="print-row"><span class="print-row-label">Arrival</span><span class="print-row-value">${b.arrival}</span></div>
    <div class="print-row"><span class="print-row-label">Seats</span><span class="print-row-value">${b.seats.join(", ")}</span></div>
    <div class="print-row"><span class="print-row-label">Passengers</span><span class="print-row-value">${b.passengers.map(p=>`${p.name} (${p.gender}, ${p.age})`).join(" | ")}</span></div>
    <div class="print-row"><span class="print-row-label">Contact</span><span class="print-row-value">${b.contact.email}</span></div>
    <div class="print-row"><span class="print-row-label">Amount Paid</span><span class="print-row-value" style="color:#e8420a;font-size:18px;">₹${b.totalAmount}</span></div>`;
  printTicket.classList.remove("hidden");
  window.print();
  printTicket.classList.add("hidden");
}

// --- MY BOOKINGS ---
function openMyBookings() {
  const bookings=getBookings();
  if(bookings.length===0) {
    myBookingsList.innerHTML=`<div class="no-bookings"><div class="no-bookings-icon">🎫</div><h4>No Bookings Yet</h4><p style="color:var(--text-muted);margin-top:8px;">Book your first trip!</p></div>`;
  } else {
    myBookingsList.innerHTML=[...bookings].reverse().map(b=>`
      <div class="booking-item">
        <div class="booking-item-header"><span class="booking-pnr">PNR: ${b.pnr}</span><span class="booking-status">✅ ${b.status}</span></div>
        <div class="booking-route">${b.from} → ${b.to}</div>
        <div class="booking-meta">🚌 ${b.busName} | 📅 ${formatDate(b.date)} | 💺 Seats: ${b.seats.join(", ")} | 💰 ₹${b.totalAmount}</div>
      </div>`).join("");
  }
  openModal(bookingsModal);
}

// --- LOCALSTORAGE ---
function saveBooking(booking) {
  const all=getBookings(); all.push(booking);
  localStorage.setItem("busgo_bookings",JSON.stringify(all));
}
function getBookings() {
  try { return JSON.parse(localStorage.getItem("busgo_bookings"))||[]; } catch { return []; }
}

// --- HELPERS ---
function swapCities() { const t=fromCityEl.value; fromCityEl.value=toCityEl.value; toCityEl.value=t; }
function generatePNR() {
  const c="ABCDEFGHJKLMNPQRSTUVWXYZ", d="0123456789";
  let p="";
  for(let i=0;i<3;i++) p+=c[Math.floor(Math.random()*c.length)];
  for(let i=0;i<6;i++) p+=d[Math.floor(Math.random()*d.length)];
  return p;
}
function formatDate(s) {
  return new Date(s).toLocaleDateString("en-IN",{weekday:"short",year:"numeric",month:"short",day:"numeric"});
}
function startNewBooking() {
  closeModal(summaryModal);
  state.selectedBus=null; state.selectedSeats=[];
  state.passengerDetails=[]; state.contactInfo={}; state.currentBooking=null;
  window.scrollTo({top:0,behavior:"smooth"});
}
function openModal(m)  { m.classList.remove("hidden"); document.body.style.overflow="hidden"; }
function closeModal(m) { m.classList.add("hidden"); document.body.style.overflow=""; }

// --- TOAST ---
let toastTimer;
function showToast(msg,type="success") {
  toastEl.textContent=msg; toastEl.className=`toast ${type}`;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toastEl.classList.add("hidden"),3500);
}

// --- SCROLL ANIMATION ---
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity="1";e.target.style.transform="translateY(0)";}});
},{threshold:0.1});
document.querySelectorAll(".feature-card").forEach((c,i)=>{
  c.style.opacity="0"; c.style.transform="translateY(30px)";
  c.style.transition=`opacity 0.5s ease ${i*0.1}s,transform 0.5s ease ${i*0.1}s`;
  observer.observe(c);
}); 
   // Home button scroll fix
function scrollToHome() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
