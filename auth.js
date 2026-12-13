// ============================================================
// auth.js — Discover Nepal Auth Utility (localStorage-based)
// ============================================================

const AUTH_KEY = 'dn_current_user';
const USERS_KEY = 'dn_users';

// Seed admin user on first load
(function seedAdmin() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (!users.find(u => u.email === 'admin@nepal.com')) {
        users.push({
            id: 'admin_001',
            name: 'Admin Nepal',
            email: 'admin@nepal.com',
            password: 'admin123',
            phone: '',
            role: 'admin',
            avatar: 'https://ui-avatars.com/api/?name=Admin+Nepal&background=c0392b&color=fff',
            joinedAt: new Date().toISOString(),
            orders: [],
            cart: []
        });
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
})();

// Seed sample products if none exist
(function seedProducts() {
    if (!localStorage.getItem('dn_products')) {
        const products = [
            { 
                id: 'p1', name: 'Traditional Thangka', 
                description: 'Hand-painted Buddhist artwork from Kathmandu', 
                longDescription: 'Thangka is a Tibetan Buddhist painting on cotton, silk appliqué, usually depicting a Buddhist deity, scene, or mandala. These are not flat decorations but spiritual tools used in meditation. Our Thangkas are painted by master artisans in the Kathmandu Valley using traditional mineral pigments and 24k gold.',
                price: 85, category: 'Art', 
                image: 'thanka.jpg', 
                images: ['thanka.jpg', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Thangka_of_the_Medicine_Buddha.jpg/320px-Thangka_of_the_Medicine_Buddha.jpg', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Avalokitesvara_Thangka.jpg/320px-Avalokitesvara_Thangka.jpg'],
                maker: 'Pasang, Kathmandu', stock: 10, sales: 24, createdAt: new Date().toISOString() 
            },
            { 
                id: 'p2', name: 'Handmade Khukuri', 
                description: 'Traditional Nepalese curved knife from Gorkha', 
                longDescription: 'The Khukuri is the national knife of Nepal, famous as the weapon of the Gurkhas. Each blade is hand-forged from high-carbon steel and features the characteristic "cho" notch. The handle is made from water buffalo horn or rosewood, providing a perfect grip for both utility and ceremonial use.',
                price: 120, category: 'Metalwork', 
                image: 'khukuri.jpg', 
                images: ['khukuri.jpg', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Khukuri_2.jpg/320px-Khukuri_2.jpg'],
                maker: 'Bishnu, Gorkha', stock: 5, sales: 15, createdAt: new Date().toISOString() 
            },
            { 
                id: 'p3', name: 'Cashmere Pashmina', 
                description: '100% pure cashmere scarf, hand-woven in Pokhara', 
                longDescription: 'Pashmina is the finest quality of cashmere wool. The wool comes from the Changthangi goat, found in the high altitudes of the Himalayas. These scarves are hand-spun and woven on traditional looms in Pokhara. They are incredibly soft, lightweight, and provide exceptional warmth.',
                price: 65, category: 'Textiles', 
                image: 'pasmina.jpg', 
                images: ['pasmina.jpg', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Cashmere_wool.jpg/320px-Cashmere_wool.jpg'],
                maker: 'Laxmi, Pokhara', stock: 20, sales: 42, createdAt: new Date().toISOString() 
            },
            { 
                id: 'p4', name: 'Singing Bowl Set', 
                description: 'Handcrafted Tibetan singing bowl with mallet', 
                longDescription: 'Tibetan singing bowls are used in sound therapy and meditation. When struck or rubbed with a mallet, they produce a rich, deep tone that promotes relaxation and healing. Our bowls are hand-hammered using a seven-metal alloy representing the celestial bodies.',
                price: 45, category: 'Metalwork', 
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Singing_bowl_struck.jpg/320px-Singing_bowl_struck.jpg', 
                images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Singing_bowl_struck.jpg/320px-Singing_bowl_struck.jpg', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Singing_bowls.jpg/320px-Singing_bowls.jpg'],
                maker: 'Ram, Bhaktapur', stock: 15, sales: 38, createdAt: new Date().toISOString() 
            },
            { 
                id: 'p5', name: 'Dhaka Fabric Roll', 
                description: 'Traditional Dhaka woven textile from Palpa', 
                longDescription: 'Palpali Dhaka is a hand-loomed fabric known for its colorful geometric patterns. It is traditionally used to make the "Dhaka Topi" (national cap) and shawls. Each pattern is unique to the weaver and reflects the heart of Nepalese tradition.',
                price: 30, category: 'Textiles', 
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Dhaka_fabric.jpg/320px-Dhaka_fabric.jpg', 
                images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Dhaka_fabric.jpg/320px-Dhaka_fabric.jpg'],
                maker: 'Sita, Palpa', stock: 30, sales: 55, createdAt: new Date().toISOString() 
            },
        ];
        localStorage.setItem('dn_products', JSON.stringify(products));
    }
    // Seed orders
    if (!localStorage.getItem('dn_orders')) {
        localStorage.setItem('dn_orders', JSON.stringify([
            { id: 'o1', userId: 'admin_001', userName: 'Sarah K.', items: [{productId:'p1', name:'Traditional Thangka', price:85, qty:1}], total: 85, status: 'Delivered', date: '2025-03-10' },
            { id: 'o2', userId: 'admin_001', userName: 'Rajendra T.', items: [{productId:'p3', name:'Cashmere Pashmina', price:65, qty:2}], total: 130, status: 'Processing', date: '2025-03-18' },
            { id: 'o3', userId: 'admin_001', userName: 'Emma L.', items: [{productId:'p2', name:'Handmade Khukuri', price:120, qty:1}], total: 120, status: 'Shipped', date: '2025-03-20' },
        ]));
    }
})();

// ── Core Helpers ─────────────────────────────────────────────

function getCurrentUser() {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
}

function setCurrentUser(user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

function logout() {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = 'login.html';
}

function isAdmin() {
    const u = getCurrentUser();
    return u && u.role === 'admin';
}

function requireAuth() {
    if (!getCurrentUser()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function requireAdmin() {
    if (!isAdmin()) {
        window.location.href = getCurrentUser() ? 'index.html' : 'login.html';
        return false;
    }
    return true;
}

// ── User Registration/Login ───────────────────────────────────

function registerUser({ name, email, password, phone, role }) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (users.find(u => u.email === email)) return { success: false, error: 'Email already registered.' };
    const user = {
        id: 'u_' + Date.now(),
        name, email, password, phone,
        role: role || 'user',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=e67e22&color=fff`,
        joinedAt: new Date().toISOString(),
        orders: [], cart: []
    };
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    setCurrentUser(user);
    return { success: true, user };
}

function loginWithEmail(email, password) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, error: 'Invalid email or password.' };
    setCurrentUser(user);
    return { success: true, user };
}

// Phone OTP simulation — store pending OTPs
function sendOTP(phone) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    sessionStorage.setItem('dn_otp_' + phone, code);
    sessionStorage.setItem('dn_otp_phone', phone);
    console.log(`[DEV] OTP for ${phone}: ${code}`); // visible in dev console
    return code; // returned so UI can display it for demo
}

function verifyOTP(phone, code) {
    return sessionStorage.getItem('dn_otp_' + phone) === code;
}

function loginWithPhone(phone) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    let user = users.find(u => u.phone === phone);
    if (!user) {
        // Auto-register on first phone login
        const result = registerUser({ name: 'Nepal User', email: phone + '@phone.dn', password: '', phone, role: 'user' });
        return result;
    }
    setCurrentUser(user);
    return { success: true, user };
}

// ── Cart Helpers ─────────────────────────────────────────────

function getCart() {
    return JSON.parse(localStorage.getItem('dn_cart') || '[]');
}

function addToCart(product) {
    const cart = getCart();
    const idx = cart.findIndex(i => i.id === product.id);
    if (idx > -1) { cart[idx].qty++; } else { cart.push({ ...product, qty: 1 }); }
    localStorage.setItem('dn_cart', JSON.stringify(cart));
    updateCartBadge();
}

function removeFromCart(productId) {
    const cart = getCart().filter(i => i.id !== productId);
    localStorage.setItem('dn_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartQty(productId, qty) {
    const cart = getCart();
    const idx = cart.findIndex(i => i.id === productId);
    if (idx > -1) {
        if (qty <= 0) { cart.splice(idx, 1); } else { cart[idx].qty = qty; }
    }
    localStorage.setItem('dn_cart', JSON.stringify(cart));
    updateCartBadge();
}

function clearCart() {
    localStorage.setItem('dn_cart', JSON.stringify([]));
    updateCartBadge();
}

function getCartTotal() {
    return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function updateCartBadge() {
    const count = getCart().reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('.cart-badge').forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

// ── Navbar Injection ──────────────────────────────────────────

function injectNavAuth() {
    const user = getCurrentUser();
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    // Remove existing auth items to avoid duplication
    navLinks.querySelectorAll('.nav-auth-item').forEach(e => e.remove());

    // Cart icon
    const cartLi = document.createElement('li');
    cartLi.className = 'nav-auth-item';
    cartLi.innerHTML = `<a href="cart.html" class="nav-cart-link" id="nav-cart-btn">
        <i class="fas fa-shopping-cart"></i>
        <span class="cart-badge" style="display:none">0</span>
    </a>`;
    navLinks.appendChild(cartLi);

    if (user) {
        // Admin link
        if (user.role === 'admin') {
            const adminLi = document.createElement('li');
            adminLi.className = 'nav-auth-item';
            adminLi.innerHTML = `<a href="admin.html" class="btn-admin-nav"><i class="fas fa-shield-alt"></i> Admin</a>`;
            navLinks.appendChild(adminLi);
        }
        // User avatar + dropdown
        const userLi = document.createElement('li');
        userLi.className = 'nav-auth-item nav-user-dropdown';
        userLi.innerHTML = `
            <button class="nav-user-btn" id="nav-user-btn" onclick="toggleUserDropdown()">
                <img src="${user.avatar}" alt="${user.name}" class="nav-avatar">
                <span>${user.name.split(' ')[0]}</span>
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="nav-dropdown" id="nav-dropdown">
                <a href="#"><i class="fas fa-user"></i> My Profile</a>
                <a href="cart.html"><i class="fas fa-box"></i> My Orders</a>
                ${user.role === 'admin' ? '<a href="admin.html"><i class="fas fa-cog"></i> Admin Panel</a>' : ''}
                <a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>`;
        navLinks.appendChild(userLi);
    } else {
        const loginLi = document.createElement('li');
        loginLi.className = 'nav-auth-item';
        loginLi.innerHTML = `<a href="login.html" class="btn btn-primary btn-sm-nav"><i class="fas fa-sign-in-alt"></i> Login</a>`;
        navLinks.appendChild(loginLi);
    }

    updateCartBadge();
}

function toggleUserDropdown() {
    document.getElementById('nav-dropdown')?.classList.toggle('show');
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-user-dropdown')) {
        document.getElementById('nav-dropdown')?.classList.remove('show');
    }
});
