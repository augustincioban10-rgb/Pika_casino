//NAVIGARE INTRE PAGINI
function showPage(id) {
  // Ascunde toate paginile
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.remove('active');
  });

  // Scoate clasa activa de pe toate linkurile din navbar
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    a.classList.remove('active');
  });

  // Arata pagina ceruta
  document.getElementById('page-' + id).classList.add('active');

  // Marcheaza linkul activ in navbar
  var navEl = document.getElementById('nav-' + id);
  if (navEl) {
    navEl.classList.add('active');
  }

  // Scroll la inceput
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Daca e pagina de sport, incarca meciurile
  if (id === 'sport') {
    renderMatches(currentSport);
  }
}

// TOAST (mesaj mic in colt)
function showToast(title, msg) {
  var t = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');

  // Dispare dupa 3.5 secunde
  setTimeout(function() {
    t.classList.remove('show');
  }, 3500);
}

// JACKPOT (creste in timp real)
var jackpot = 247832;

setInterval(function() {
  // Creste cu un numar random intre 1 si 15
  jackpot += Math.floor(Math.random() * 15) + 1;
  var fmt = jackpot.toLocaleString('ro-RO') + ' MDL';

  var el1 = document.getElementById('jackpot');
  var el2 = document.getElementById('jackpot2');

  if (el1) el1.textContent = fmt;
  if (el2) el2.textContent = fmt;
}, 800);

// DATE MECIURI SPORT
var matchData = {
  fotbal: [
    { home: 'FC Milsami',       away: 'FC Petrocub',        time: "LIVE 67'",      live: true,  odds: ['2.10','1','3.20','X','3.40','2'], score: '1 - 0' },
    { home: 'Zimbru Chișinău',  away: 'Sheriff Tiraspol',   time: 'Azi 21:00',     live: false, odds: ['2.80','1','3.10','X','2.40','2'], score: null },
    { home: 'Real Madrid',      away: 'Barcelona',          time: 'Mâine 22:00',   live: false, odds: ['1.85','1','3.40','X','4.20','2'], score: null },
    { home: 'Manchester City',  away: 'Arsenal',            time: 'Azi 19:30',     live: false, odds: ['1.70','1','3.60','X','4.80','2'], score: null },
    { home: 'Bayern München',   away: 'Borussia Dortmund',  time: "LIVE 34'",      live: true,  odds: ['1.55','1','4.00','X','6.00','2'], score: '0 - 0' }
  ],
  tenis: [
    { home: 'Simona Halep',   away: 'Elena Rybakina', time: 'LIVE Set 2', live: true,  odds: ['1.90','1','—','—','1.90','2'], score: '6-4, 3-2' },
    { home: 'Carlos Alcaraz', away: 'Novak Djokovic', time: 'Azi 15:00',  live: false, odds: ['1.65','1','—','—','2.20','2'], score: null }
  ],
  baschet: [
    { home: 'L.A. Lakers',   away: 'Golden State', time: 'LIVE Q3',      live: true,  odds: ['1.75','1','—','—','2.05','2'], score: '78 - 82' },
    { home: 'BC Chișinău',   away: 'BC Cahul',     time: 'Mâine 18:00',  live: false, odds: ['1.40','1','—','—','2.90','2'], score: null }
  ],
  hochei: [
    { home: 'HC Olimpia Chișinău', away: 'HC Dunărea', time: 'Azi 20:00', live: false, odds: ['2.00','1','3.50','X','3.20','2'], score: null }
  ],
  formula1: [
    { home: 'Max Verstappen', away: 'Lewis Hamilton', time: 'Duminică GP', live: false, odds: ['1.30','1','—','—','3.50','2'], score: null }
  ],
  box: [
    { home: 'Florian Marku', away: 'Josh Taylor', time: 'Sâmbătă 22:00', live: false, odds: ['3.20','1','—','—','1.35','2'], score: null }
  ]
};

var currentSport = 'fotbal';

// Schimba sportul afisat
function filterSport(el, sport) {
  document.querySelectorAll('.sport-tab').forEach(function(t) {
    t.classList.remove('active');
  });
  el.classList.add('active');
  currentSport = sport;
  renderMatches(sport);
}

// Afiseaza meciurile pe ecran
function renderMatches(sport) {
  var list = document.getElementById('match-list');
  if (!list) return;

  var matches = matchData[sport] || [];

  // Construieste HTML-ul pentru fiecare meci
  var html = '';
  for (var i = 0; i < matches.length; i++) {
    var m = matches[i];

    // Scorul echipei gazda
    var scor1 = '';
    if (m.score) {
      scor1 = '<div class="team-info" style="color:var(--gold)">' + m.score.split(' - ')[0] + '</div>';
    }

    // Scorul echipei oaspete
    var scor2 = '';
    if (m.score) {
      scor2 = '<div class="team-info" style="color:var(--gold)">' + m.score.split(' - ')[1] + '</div>';
    }

    // Eticheta LIVE sau ora meciului
    var timeHtml = '';
    if (m.live) {
      timeHtml = '<div class="match-time"><span class="live-badge"><span class="live-dot"></span>Live</span></div>';
    } else {
      timeHtml = '<div class="match-time">' + m.time + '</div>';
    }

    // Butonul pentru egal (X) - doar la fotbal/hochei
    var egalBtn = '';
    if (m.odds[2] !== '—') {
      egalBtn = '<button class="odd-btn" onclick="showToast(\'Pariu adăugat!\',\'Egal — cotă ' + m.odds[2] + '\')">'
              + '<span>' + m.odds[3] + '</span>' + m.odds[2] + '</button>';
    }

    html += '<div class="match-card">'
          + '  <div class="team">'
          + '    <div class="team-name">' + m.home + '</div>'
          + scor1
          + '  </div>'
          + '  <div class="match-center">'
          + timeHtml
          + '    <div class="odds-row">'
          + '      <button class="odd-btn" onclick="showToast(\'Pariu adăugat!\',\'' + m.home + ' câștigă — cotă ' + m.odds[0] + '\')">'
          + '        <span>' + m.odds[1] + '</span>' + m.odds[0]
          + '      </button>'
          + egalBtn
          + '      <button class="odd-btn" onclick="showToast(\'Pariu adăugat!\',\'' + m.away + ' câștigă — cotă ' + m.odds[4] + '\')">'
          + '        <span>' + m.odds[5] + '</span>' + m.odds[4]
          + '      </button>'
          + '    </div>'
          + '  </div>'
          + '  <div class="team right">'
          + '    <div class="team-name">' + m.away + '</div>'
          + scor2
          + '  </div>'
          + '</div>';
  }

  list.innerHTML = html;
}

// Incarca meciurile de fotbal la inceput
renderMatches('fotbal');

// PAGINA PRODUSE — date JSON inline

var produseData = [
  { id:1, nume:"Pachet Bronze",   categorie:"Depuneri", pret:"100 MDL",  bonus:"10% Bonus",         freeSpins:20,  icon:"🥉", disponibil:true,  descriere:"Pachetul de start ideal pentru jucătorii noi. Include 10% bonus pe depunere și 20 free spins." },
  { id:2, nume:"Pachet Silver",   categorie:"Depuneri", pret:"300 MDL",  bonus:"25% Bonus",         freeSpins:50,  icon:"🥈", disponibil:true,  descriere:"Pachet intermediar cu bonus crescut și acces la turnee săptămânale. Include 50 free spins." },
  { id:3, nume:"Pachet Gold",     categorie:"Depuneri", pret:"500 MDL",  bonus:"50% Bonus",         freeSpins:100, icon:"🥇", disponibil:true,  descriere:"Cel mai popular pachet! Bonus generos, 100 free spins și acces la masa VIP de Blackjack." },
  { id:4, nume:"Pachet Platinum", categorie:"VIP",      pret:"1000 MDL", bonus:"75% Bonus",         freeSpins:200, icon:"💎", disponibil:true,  descriere:"Experiență VIP completă. Manager personal, cashback 10%, 200 free spins și turnee exclusive." },
  { id:5, nume:"Pachet Diamond",  categorie:"VIP",      pret:"2500 MDL", bonus:"100% Bonus",        freeSpins:500, icon:"👑", disponibil:true,  descriere:"Pachetul suprem. Bonus 100%, 500 free spins, cashback 15% și acces nelimitat VIP." },
  { id:6, nume:"Free Spins Pack", categorie:"Sloturi",  pret:"50 MDL",   bonus:"30 Free Spins",     freeSpins:30,  icon:"🎰", disponibil:true,  descriere:"30 rotiri gratuite pe Burning Hot, Gates of Olympus și Sweet Bonanza." },
  { id:7, nume:"Turbo Poker",     categorie:"Poker",    pret:"200 MDL",  bonus:"Chips Bonus",       freeSpins:0,   icon:"♠️", disponibil:true,  descriere:"Fiș bonus pentru mesele de Poker Texas Hold'em și Casino Hold'em. Valabil 7 zile." },
  { id:8, nume:"Sport Bonus",     categorie:"Pariuri",  pret:"150 MDL",  bonus:"20% Bonus Pariuri", freeSpins:0,   icon:"⚽", disponibil:false, descriere:"20% extra pe primul pariu plasat pe fotbal sau tenis." }
];

var produseFiltruActiv = 'Toate';

function redareFiltre() {
  var categorii = ['Toate'];
  for (var i = 0; i < produseData.length; i++) {
    if (categorii.indexOf(produseData[i].categorie) === -1) {
      categorii.push(produseData[i].categorie);
    }
  }
  var html = '';
  for (var j = 0; j < categorii.length; j++) {
    var cls = categorii[j] === produseFiltruActiv ? 'sport-tab active' : 'sport-tab';
    html += '<button class="' + cls + '" onclick="filtreazaProduse(this,\'' + categorii[j] + '\')">' + categorii[j] + '</button>';
  }
  document.getElementById('produse-filters').innerHTML = html;
}

function filtreazaProduse(el, cat) {
  document.querySelectorAll('#produse-filters .sport-tab').forEach(function(b) { b.classList.remove('active'); });
  el.classList.add('active');
  produseFiltruActiv = cat;
  redareProduse(cat);
}

function redareProduse(cat) {
  var grid = document.getElementById('produse-grid');
  if (!grid) return;

  var lista = produseData.filter(function(p) {
    return cat === 'Toate' || p.categorie === cat;
  });

  var html = '';
  for (var i = 0; i < lista.length; i++) {
    var p = lista[i];

    var spinsHtml = p.freeSpins > 0
      ? '<p>🎰 <strong>' + p.freeSpins + ' Free Spins</strong> incluse în pachet.</p>'
      : '';

    var statusHtml = !p.disponibil
      ? '<p style="color:#E74C3C;font-size:0.78rem">⛔ Momentan indisponibil</p>'
      : '';

    var btnHtml = p.disponibil
      ? '<button class="promo-cta" onclick="showToast(\'Pachet selectat!\',\'' + p.nume + ' — ' + p.bonus + '\')">Activează Acum</button>'
      : '<button class="promo-cta" style="opacity:0.4;cursor:not-allowed" disabled>Indisponibil</button>';

    html += '<div class="promo-card">'
          + '  <div class="promo-header">'
          + '    <span class="promo-icon">' + p.icon + '</span>'
          + '    <div class="promo-amount">' + p.pret + '</div>'
          + '    <div class="promo-name">' + p.nume + '</div>'
          + '    <div style="font-size:0.78rem;color:var(--gold);margin-top:0.3rem;font-weight:600">' + p.bonus + '</div>'
          + '  </div>'
          + '  <div class="promo-body">'
          + '    <p>' + p.descriere + '</p>'
          + spinsHtml
          + statusHtml
          + btnHtml
          + '  </div>'
          + '</div>';
  }
  grid.innerHTML = html;
}

function initProduse() {
  redareFiltre();
  redareProduse(produseFiltruActiv);
}

var _origShowPage = showPage;
showPage = function(id) {
  _origShowPage(id);
  if (id === 'produse') { initProduse(); }
};