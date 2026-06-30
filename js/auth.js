'use strict';

const BYV_USERS_KEY   = 'byv_users';
const BYV_SESSION_KEY = 'byv_session';

/* ── User Storage ── */
function getUsers() {
  return JSON.parse(localStorage.getItem(BYV_USERS_KEY) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(BYV_USERS_KEY, JSON.stringify(users));
}

/* ── Session Management ── */
function getSession() {
  try {
    return JSON.parse(localStorage.getItem(BYV_SESSION_KEY));
  } catch { return null; }
}

function setSession(user) {
  localStorage.setItem(BYV_SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(BYV_SESSION_KEY);
}

function isLoggedIn() {
  return getSession() !== null;
}

/* ── Register new user ── */
function registerUser(userData) {
  const users = getUsers();
  const exists = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
  if (exists) return { success: false, message: 'An account with this email already exists.' };
  const newUser = {
    id:          Date.now().toString(),
    name:        userData.name,
    email:       userData.email,
    phone:       userData.phone || '',
    password:    userData.password, // plain text (localStorage demo only)
    city:        userData.city || '',
    dob:         userData.dob || '',
    gender:      userData.gender || '',
    createdAt:   new Date().toISOString(),
    preferences: [],
    bookings:    sampleBookings(),
  };
  users.push(newUser);
  saveUsers(users);
  // Start session (exclude password)
  const { password: _, ...sessionUser } = newUser;
  setSession(sessionUser);
  return { success: true, user: sessionUser };
}

/* ── Login existing user ── */
function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return { success: false, message: 'Invalid email or password. Please try again.' };
  const { password: _, ...sessionUser } = user;
  setSession(sessionUser);
  return { success: true, user: sessionUser };
}

/* ── Update user profile ── */
function updateUserProfile(updates) {
  const session = getSession();
  if (!session) return;
  const users = getUsers();
  const idx = users.findIndex(u => u.id === session.id);
  if (idx === -1) return;
  Object.assign(users[idx], updates);
  saveUsers(users);
  const { password: _, ...updatedSession } = users[idx];
  setSession(updatedSession);
  return updatedSession;
}

/* ── Update password ── */
function updatePassword(currentPwd, newPwd) {
  const session = getSession();
  if (!session) return { success: false, message: 'Not logged in.' };
  const users = getUsers();
  const user = users.find(u => u.id === session.id);
  if (!user || user.password !== currentPwd) {
    return { success: false, message: 'Current password is incorrect.' };
  }
  user.password = newPwd;
  saveUsers(users);
  return { success: true };
}

/* ── Sample bookings for new users ── */
function sampleBookings() {
  return [
    {
      id: 'BYV001',
      destination: 'Goa Beach Escape',
      date: '2025-03-15',
      travelers: 2,
      status: 'Completed',
      amount: '₹31,998',
      type: 'Domestic',
    },
    {
      id: 'BYV002',
      destination: 'Bali Island Bliss',
      date: '2025-08-20',
      travelers: 2,
      status: 'Confirmed',
      amount: '₹1,29,998',
      type: 'International',
    },
  ];
}

/* ── Navbar Auth Injection (runs on every page) ── */
function injectNavAuth() {
  const navInner = document.querySelector('.nav-inner');
  if (!navInner) return;

  const session = getSession();
  const existing = document.getElementById('nav-auth-area');
  if (existing) existing.remove();

  const wrapper = document.createElement('div');
  wrapper.id = 'nav-auth-area';
  wrapper.style.cssText = 'display:flex;align-items:center;gap:10px;flex-shrink:0;';

  if (session) {
    const initial = session.name ? session.name.charAt(0).toUpperCase() : 'U';
    wrapper.innerHTML = `
      <div class="nav-user-btn" id="navUserBtn" tabindex="0" role="button"
           aria-haspopup="true" aria-expanded="false"
           style="display:flex;align-items:center;gap:9px;cursor:pointer;padding:6px 14px 6px 6px;
                  border-radius:50px;transition:background 0.3s ease;position:relative;">
        <div style="width:34px;height:34px;border-radius:50%;background:var(--gold);color:var(--navy);
                    display:flex;align-items:center;justify-content:center;font-weight:700;
                    font-family:var(--font-heading);font-size:1rem;flex-shrink:0;"
             aria-hidden="true">${initial}</div>
        <span class="nav-user-name" style="font-size:0.85rem;font-weight:600;max-width:90px;
               overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
        <i class="fas fa-chevron-down" style="font-size:0.6rem;opacity:0.7;"></i>

        <div id="navUserDropdown"
             style="position:absolute;top:calc(100% + 10px);right:0;min-width:180px;
                    background:var(--white);border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,0.15);
                    border:1px solid var(--border);padding:8px;z-index:2000;
                    display:none;animation:fadeUp 0.2s ease both;">
          <a href="profile.html"
             style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;
                    font-size:0.85rem;color:var(--text-dark);transition:background 0.2s;">
            <i class="fas fa-user" style="color:var(--gold);width:14px;"></i> My Profile
          </a>
          <a href="profile.html#bookings"
             style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;
                    font-size:0.85rem;color:var(--text-dark);transition:background 0.2s;">
            <i class="fas fa-suitcase" style="color:var(--gold);width:14px;"></i> My Bookings
          </a>
          <hr style="border:none;border-top:1px solid var(--border);margin:6px 0;" />
          <button id="navLogoutBtn"
                  style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;
                         font-size:0.85rem;color:#e74c3c;background:none;border:none;cursor:pointer;
                         width:100%;transition:background 0.2s;font-family:var(--font-body);">
            <i class="fas fa-sign-out-alt" style="width:14px;"></i> Logout
          </button>
        </div>
      </div>
    `;

    // Set name
    setTimeout(() => {
      const nameEl = wrapper.querySelector('.nav-user-name');
      if (nameEl && session.name) {
        const firstName = session.name.split(' ')[0];
        nameEl.textContent = firstName;
      }

      // Toggle dropdown
      const userBtn  = wrapper.querySelector('#navUserBtn');
      const dropdown = wrapper.querySelector('#navUserDropdown');

      userBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.style.display !== 'none';
        dropdown.style.display = isOpen ? 'none' : 'block';
        userBtn.setAttribute('aria-expanded', String(!isOpen));
      });

      document.addEventListener('click', () => {
        if (dropdown) dropdown.style.display = 'none';
      });

      // Logout
      wrapper.querySelector('#navLogoutBtn')?.addEventListener('click', () => {
        clearSession();
        window.location.href = 'index.html';
      });

      // Hover styles for dropdown items
      wrapper.querySelectorAll('#navUserDropdown a, #navUserDropdown button').forEach(el => {
        el.addEventListener('mouseenter', () => el.style.background = 'var(--cream)');
        el.addEventListener('mouseleave', () => el.style.background = '');
      });
    }, 0);

  } else {
    wrapper.innerHTML = `
      <a href="auth.html" class="nav-auth-login"
         style="display:inline-flex;align-items:center;gap:6px;padding:9px 20px;
                border-radius:50px;font-size:0.85rem;font-weight:600;letter-spacing:0.04em;
                border:2px solid rgba(255,255,255,0.65);color:var(--white);
                transition:all 0.3s ease;text-decoration:none;"
         id="navLoginLink">
        <i class="fas fa-user"></i> Login
      </a>
    `;
    // Scrolled state
    const loginLink = wrapper.querySelector('#navLoginLink');
    if (loginLink) {
      const syncLoginStyle = () => {
        if (navbar && navbar.classList.contains('scrolled')) {
          loginLink.style.borderColor = 'var(--gold)';
          loginLink.style.color = 'var(--gold)';
        } else {
          loginLink.style.borderColor = 'rgba(255,255,255,0.65)';
          loginLink.style.color = 'var(--white)';
        }
      };
      window.addEventListener('scroll', syncLoginStyle, { passive: true });
      syncLoginStyle();
    }
  }

  const hamburger = document.getElementById('hamburger');
  navInner.insertBefore(wrapper, hamburger);
}

// Run auth injection after DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectNavAuth);
} else {
  injectNavAuth();
}
