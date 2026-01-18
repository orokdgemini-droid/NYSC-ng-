// app.js — minimal client-side authentication and page logic
// Demo credentials (in a real app, do this on the server)
const MOCK_USER = {
  username: 'corper',
  password: 'nysc2026',
  fullName: 'John Doe',
  status: 'Active',
  callUpNumber: null // intentionally null to show "not available"
};

function saveAuth(user) {
  sessionStorage.setItem('nysc_auth', JSON.stringify(user));
}

function clearAuth() {
  sessionStorage.removeItem('nysc_auth');
}

function getAuth() {
  try {
    return JSON.parse(sessionStorage.getItem('nysc_auth'));
  } catch {
    return null;
  }
}

/* --------- Login Page Logic --------- */
function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const username = document.getElementById('username');
  const password = document.getElementById('password');
  const error = document.getElementById('error');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    error.hidden = true;
    const u = (username.value || '').trim();
    const p = (password.value || '').trim();

    if (!u || !p) {
      showError('Please enter both username and password.');
      return;
    }

    if (u === MOCK_USER.username && p === MOCK_USER.password) {
      // login success
      const authUser = {
        username: MOCK_USER.username,
        fullName: MOCK_USER.fullName,
        status: MOCK_USER.status,
        callUpNumber: MOCK_USER.callUpNumber
      };
      saveAuth(authUser);
      // Redirect to dashboard
      window.location.href = 'dashboard.html';
    } else {
      showError('Invalid username or password. Please check and try again.');
    }
  });

  function showError(msg) {
    error.textContent = msg;
    error.hidden = false;
  }
}

/* --------- Dashboard Page Logic --------- */
function initDashboardPage() {
  // Elements may not exist on other pages
  const welcomeMessage = document.getElementById('welcomeMessage');
  const fullNameEl = document.getElementById('fullName');
  const statusBadge = document.getElementById('statusBadge');
  const callUpNumber = document.getElementById('callUpNumber');
  const callupNote = document.getElementById('callupNote');
  const logoutBtn = document.getElementById('logoutBtn');

  // Enforce authentication
  const auth = getAuth();
  if (!auth) {
    // redirect to login if unauthenticated
    window.location.href = 'index.html';
    return;
  }

  if (welcomeMessage) {
    welcomeMessage.textContent = `Welcome, ${auth.fullName}`;
  }
  if (fullNameEl) fullNameEl.textContent = auth.fullName;
  if (statusBadge) statusBadge.textContent = auth.status;

  if (callUpNumber) {
    callUpNumber.textContent = auth.callUpNumber || '—';
  }
  if (callupNote) {
    if (auth.callUpNumber) {
      callupNote.textContent = '';
    } else {
      callupNote.textContent = 'Call up number not available';
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearAuth();
      window.location.href = 'index.html';
    });
  }
}

/* --------- Initialize appropriate page --------- */
document.addEventListener('DOMContentLoaded', () => {
  initLoginPage();
  initDashboardPage();

  // convenience: if user is already authenticated and opens index.html, redirect to dashboard
  const onIndexLoginPage = !!document.getElementById('loginForm');
  const auth = getAuth();
  if (onIndexLoginPage && auth) {
    window.location.href = 'dashboard.html';
  }
});