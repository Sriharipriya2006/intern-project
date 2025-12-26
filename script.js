// Ice cream menu data
const menu = [
    {
        name: 'Strawberry Delight',
        price: 99,
        image: 'strabraey.jpg'
    },
    {
        name: 'Chocolate Heaven',
        price: 109,
        image:'chocolate.webp'
},
    {
        name: 'Mango Tango',
        price: 95,
        image:'mango.webp'
    },
    {
        name: 'Vanilla Dream',
        price: 89,
        image: 'vanilla.webp'
    },
    {
        name: 'Blueberry Bliss',
        price: 105,
        image: 'blueberry.jpg'
    },
    {
        name: 'Pistachio Crunch',
        price: 115,
        image: 'pistachio.jpg'
    },
    {
        name: 'Cookies & Cream',
        price: 120,
        image: 'cookie.jpeg'
    },
    {
        name: 'Caramel Swirl',
        price: 110,
        image: 'caramel.jpeg'
    },
    {
        name: 'Minty Magic',
        price: 99,
        image: 'minty.jpeg'
    },
    {
        name: 'Coffee Craze',
        price: 125,
        image: 'coffee.jpg'
    }
];

const cart = [];

// Render menu
function renderMenu() {
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';
    menu.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'ice-cream-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button class="add-cart-btn" data-idx="${idx}">Add to Cart</button>
        `;
        menuGrid.appendChild(card);
    });
    // Add event listeners to Add to Cart buttons
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.target.getAttribute('data-idx');
            addToCart(idx);
        });
    });
}

function addToCart(idx) {
    cart.push(menu[idx]);
    updateCartCount();
    showCart();
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function showCart() {
    const cartSection = document.getElementById('cart-section');
    cartSection.classList.add('active');
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('cart-total').textContent = '';
        return;
    }
    let total = 0;
    cart.forEach((item, i) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span>${item.name}</span>
            <span>₹${item.price}</span>
        `;
        cartItems.appendChild(div);
    });
    document.getElementById('cart-total').textContent = `Total: ₹${total}`;
}

// Toggle cart section on Cart link click
const cartLink = document.getElementById('cart-link');
cartLink.addEventListener('click', (e) => {
    e.preventDefault();
    const cartSection = document.getElementById('cart-section');
    cartSection.classList.toggle('active');
    showCart();
    // Scroll to cart section
    cartSection.scrollIntoView({ behavior: 'smooth' });
});

// Hide cart section when clicking outside
window.addEventListener('click', (e) => {
    const cartSection = document.getElementById('cart-section');
    if (!cartSection.contains(e.target) && e.target.id !== 'cart-link' && !e.target.closest('#cart-link')) {
        cartSection.classList.remove('active');
    }
});

// Smooth scroll for nav links
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.hash && document.querySelector(this.hash)) {
            e.preventDefault();
            document.querySelector(this.hash).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form submission
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    contactForm.reset();
});

// Initial render
renderMenu();
updateCartCount(); 