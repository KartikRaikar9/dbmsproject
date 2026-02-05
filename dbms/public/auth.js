// Authentication and API Configuration

const API_BASE_URL = 'http://localhost:3000/api';
let currentUser = null;
let authToken = null;

// Check if user is logged in
function checkAuth() {
    authToken = localStorage.getItem('authToken');
    if (authToken) {
        currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        updateUIForAuth();
    }
}

// Update UI based on auth status
function updateUIForAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (authToken) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
    } else {
        if (loginBtn) loginBtn.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Login
async function login(contact, password) {
    try {
        console.log('Calling login API:', `${API_BASE_URL}/login`);
        console.log('With data:', { contact, password: '***' });
        
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ contact, password })
        });

        console.log('Response status:', response.status);
        const data = await response.json();
        console.log('Response data:', data);

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUIForAuth();
            closeModal('loginModal');
            showAlert('Login successful!', 'success');
            // Reload page to update UI
            setTimeout(() => window.location.reload(), 1000);
            return true;
        } else {
            console.error('Login failed:', data.error);
            showAlert(data.error || 'Login failed', 'error');
            return false;
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Network error. Is the server running? Check console for details.', 'error');
        return false;
    }
}

// Sign Up
async function signup(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUIForAuth();
            closeModal('loginModal');
            showAlert('Registration successful!', 'success');
            return true;
        } else {
            showAlert(data.error || 'Registration failed', 'error');
            return false;
        }
    } catch (error) {
        console.error('Signup error:', error);
        showAlert('Network error. Please try again.', 'error');
        return false;
    }
}

// Logout
function logout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    updateUIForAuth();
    showAlert('Logged out successfully', 'success');
    if (window.location.pathname.includes('profile.html')) {
        window.location.href = 'index.html';
    }
}

// Google Login (Mock - In production, use Google OAuth)
function handleGoogleLogin() {
    showAlert('Google login integration coming soon!', 'info');
    // In production, implement Google OAuth here
}

// Google Signup (Mock - In production, use Google OAuth)
function handleGoogleSignup() {
    showAlert('Google signup integration coming soon!', 'info');
    // In production, implement Google OAuth here
}

// API Request Helper
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }

    try {
        const response = await fetch(url, {
            ...options,
            headers
        });

        const data = await response.json();

        if (response.ok) {
            return { success: true, data };
        } else {
            return { success: false, error: data.error || 'Request failed' };
        }
    } catch (error) {
        console.error('API request error:', error);
        return { success: false, error: 'Network error' };
    }
}

// Show Alert
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type === 'error' ? 'error' : type === 'success' ? 'success' : 'info'}`;
    alertDiv.textContent = message;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '3000';
    alertDiv.style.minWidth = '300px';
    alertDiv.style.maxWidth = '500px';

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log('Login form submitted');
            const contact = document.getElementById('loginContact').value;
            const password = document.getElementById('loginPassword').value;
            console.log('Attempting login with contact:', contact);
            if (!contact || !password) {
                showAlert('Please enter both contact and password', 'error');
                return;
            }
            await login(contact, password);
        });
    } else {
        console.error('Login form not found! Check if loginForm element exists in HTML');
    }

    // Signup form handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData();
            formData.append('name', document.getElementById('signupName').value);
            formData.append('dob', document.getElementById('signupDOB').value);
            formData.append('contact', document.getElementById('signupContact').value);
            formData.append('email', document.getElementById('signupEmail').value);
            formData.append('password', document.getElementById('signupPassword').value);
            formData.append('aadharLicense', document.getElementById('signupAadhar').value);
            formData.append('noOfVehicles', document.getElementById('signupVehicles').value);
            
            const photoFile = document.getElementById('signupPhoto').files[0];
            if (photoFile) {
                formData.append('photo', photoFile);
            }

            await signup(formData);
        });
    }

    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (tab === 'login') {
                document.getElementById('loginForm').style.display = 'block';
                document.getElementById('signupForm').style.display = 'none';
            } else {
                document.getElementById('loginForm').style.display = 'none';
                document.getElementById('signupForm').style.display = 'block';
            }
        });
    });

    // Close modal on X click
    const closeBtns = document.querySelectorAll('.close');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Login button handler
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            openModal('loginModal');
        });
    }

    // Logout button handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                logout();
            }
        });
    }
});




