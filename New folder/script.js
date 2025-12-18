// FILTER PROPERTIES FUNCTION
function filterProperties() {
  const type = document.getElementById('typeFilter').value;
  const region = document.getElementById('regionFilter').value;
  const cards = document.querySelectorAll('#listingGrid .card');

  cards.forEach(card => {
    const cardType = card.dataset.type;
    const cardRegion = card.dataset.region;

    if ((type === "" || type === cardType) && (region === "" || region === cardRegion)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// AGENT MODAL
function openAgent() {
  document.getElementById('agentModal').style.display = "flex";
}

function closeAgent() {
  document.getElementById('agentModal').style.display = "none";
}

// LOGIN MODAL
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');

loginBtn.addEventListener('click', () => {
  loginModal.style.display = "flex";
});

loginModal.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = "none";
  }
});


const showLoginBtn = document.getElementById("showLoginBtn");
const showSignupBtn = document.getElementById("showSignupBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

showLoginBtn.addEventListener("click", () => {
  loginForm.style.display = "block";
  signupForm.style.display = "none";
});

showSignupBtn.addEventListener("click", () => {
  signupForm.style.display = "block";
  loginForm.style.display = "none";
});


  // Toggle Login/Signup Forms
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const showLoginBtn = document.getElementById('showLoginBtn');
  const showSignupBtn = document.getElementById('showSignupBtn');

  showLoginBtn.addEventListener('click', () => {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
  });

  showSignupBtn.addEventListener('click', () => {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
  });

  // Agent modal functions
  const agentModal = document.getElementById('agentModal');
  function openAgent() { agentModal.style.display = 'flex'; }
  function closeAgent() { agentModal.style.display = 'none'; }
  window.addEventListener('click', (e) => {
    if(e.target == agentModal) agentModal.style.display = 'none';
  });



  /* ===========================
   LOGIN / SIGNUP MODAL LOGIC
=========================== */

const loginModal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const modalTitle = document.getElementById("modalTitle");

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  loginModal.classList.add("show");
  loginForm.style.display = "block";
  signupForm.style.display = "none";
  modalTitle.innerText = "Login";
});

showSignup.addEventListener("click", () => {
  loginForm.style.display = "none";
  signupForm.style.display = "block";
  modalTitle.innerText = "Sign Up";
});

showLogin.addEventListener("click", () => {
  signupForm.style.display = "none";
  loginForm.style.display = "block";
  modalTitle.innerText = "Login";
});

window.addEventListener("click", (e) => {
  if (e.target === loginModal) {
    loginModal.classList.remove("show");
  }
});

/* ===========================
   AGENT MODAL LOGIC
=========================== */

const agentModal = document.getElementById("agentModal");

function openAgent() {
  agentModal.classList.add("show");
}

function closeAgent() {
  agentModal.classList.remove("show");
}

window.addEventListener("click", (e) => {
  if (e.target === agentModal) {
    agentModal.classList.remove("show");
  }
});

/* ===========================
   FORM SUBMIT (FRONTEND READY)
=========================== */

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Login submitted (backend ready)");
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Signup submitted (backend ready)");
});
