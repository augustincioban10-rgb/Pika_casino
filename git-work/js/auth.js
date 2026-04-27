// INREGISTRARE

function inregistrare() {
  var nume     = document.getElementById('reg-nume').value.trim();
  var prenume  = document.getElementById('reg-prenume').value.trim();
  var email    = document.getElementById('reg-email').value.trim();
  var telefon  = document.getElementById('reg-telefon').value.trim();
  var parola   = document.getElementById('reg-parola').value;
  var confirma = document.getElementById('reg-confirma').value;

  ascundeErori();

  var valid = true;

  // Campurile nu trebuie sa fie goale
  if (nume === '') { aratEroare('err-nume'); valid = false; }
  if (prenume === '') { aratEroare('err-prenume'); valid = false; }

  // Emailul trebuie sa aiba format valid
  if (email === '' || !email.includes('@') || !email.includes('.')) {
    aratEroare('err-email');
    valid = false;
  }

  // Telefonul trebuie sa contina doar cifre
  var doarCifre = telefon !== '';
  for (var i = 0; i < telefon.length; i++) {
    if (telefon[i] < '0' || telefon[i] > '9') {
      doarCifre = false;
      break;
    }
  }
  if (!doarCifre) { aratEroare('err-telefon'); valid = false; }

  // Parola trebuie sa aiba minim 8 caractere
  if (parola.length < 8) { aratEroare('err-parola'); valid = false; }

  // Confirmarea parolei trebuie sa coincida
  if (parola !== confirma) { aratEroare('err-confirma'); valid = false; }

  if (!valid) return;

  // Verificam daca emailul e deja folosit
  var utilizatori = JSON.parse(localStorage.getItem('utilizatori') || '[]');
  for (var j = 0; j < utilizatori.length; j++) {
    if (utilizatori[j].email === email) {
      aratMesaj('reg-mesaj', 'eroare-box', 'Acest email este deja înregistrat!');
      return;
    }
  }

  // Salvam utilizatorul nou in localStorage ca JSON
  var utilizatorNou = {
    nume: nume,
    prenume: prenume,
    email: email,
    telefon: telefon,
    parola: parola
  };
  utilizatori.push(utilizatorNou);
  localStorage.setItem('utilizatori', JSON.stringify(utilizatori));

  aratMesaj('reg-mesaj', 'succes', '✅ Cont creat cu succes! Te redirecționăm la login...');

  setTimeout(function() {
    showPage('login');
  }, 2000);
}


// LOGIN

function autentificare() {
  var email  = document.getElementById('login-email').value.trim();
  var parola = document.getElementById('login-parola').value;

  document.getElementById('err-login-email').style.display = 'none';
  document.getElementById('err-login-parola').style.display = 'none';
  document.getElementById('login-mesaj').style.display = 'none';

  var valid = true;
  if (email === '') { document.getElementById('err-login-email').style.display = 'block'; valid = false; }
  if (parola === '') { document.getElementById('err-login-parola').style.display = 'block'; valid = false; }
  if (!valid) return;

  // Cautam utilizatorul in localStorage
  var utilizatori = JSON.parse(localStorage.getItem('utilizatori') || '[]');
  var gasit = null;

  for (var i = 0; i < utilizatori.length; i++) {
    if (utilizatori[i].email === email && utilizatori[i].parola === parola) {
      gasit = utilizatori[i];
      break;
    }
  }

  if (gasit === null) {
    // Date gresite - afisam eroare
    aratMesaj('login-mesaj', 'eroare-box', '❌ Email sau parolă incorectă!');
  } else {
    // Login reusit - afisam succes
    aratMesaj('login-mesaj', 'succes', '✅ Autentificare reușită! Bun venit, ' + gasit.prenume + '!');
    localStorage.setItem('userLogat', JSON.stringify(gasit));
    actualizeazaNavbar();

    setTimeout(function() {
      showPage('home');
    }, 1500);
  }
}


// LOGOUT

function logout() {
  localStorage.removeItem('userLogat');
  actualizeazaNavbar();
  showToast('La revedere!', 'Ai ieșit din cont cu succes.');
  showPage('home');
}


// NAVBAR - arata/ascunde butonul de login

function actualizeazaNavbar() {
  var userLogat = JSON.parse(localStorage.getItem('userLogat') || 'null');

  if (userLogat) {
    document.getElementById('nav-nelogat').style.display = 'none';
    document.getElementById('nav-logat').style.display = 'flex';
    document.getElementById('nav-username-text').textContent = '👤 ' + userLogat.prenume + ' ' + userLogat.nume;
  } else {
    document.getElementById('nav-nelogat').style.display = 'flex';
    document.getElementById('nav-logat').style.display = 'none';
  }
}


// FUNCTII AJUTATOARE

function aratEroare(id) {
  document.getElementById(id).style.display = 'block';
}

function ascundeErori() {
  var ids = ['err-nume','err-prenume','err-email','err-telefon','err-parola','err-confirma'];
  for (var i = 0; i < ids.length; i++) {
    document.getElementById(ids[i]).style.display = 'none';
  }
  document.getElementById('reg-mesaj').style.display = 'none';
}

function aratMesaj(idElement, tip, text) {
  var el = document.getElementById(idElement);
  el.className = 'mesaj-general ' + tip;
  el.textContent = text;
  el.style.display = 'block';
}

// La pornirea paginii verificam daca e cineva logat
actualizeazaNavbar();