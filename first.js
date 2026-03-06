document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
});
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-menu');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  // Shop Filters (only if on shop page)
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  const productsGrid = document.getElementById('productsGrid');

  if (categoryFilter && sortFilter && productsGrid) {
    const products = Array.from(productsGrid.querySelectorAll('.product-card'));

    function filterAndSort() {
      let filtered = [...products];

      // Category filter
      const cat = categoryFilter.value;
      if (cat !== 'all') {
        filtered = filtered.filter(p => p.dataset.category === cat);
      }

      // Sort
      const sort = sortFilter.value;
      if (sort === 'price-low') {
        filtered.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
      } else if (sort === 'price-high') {
        filtered.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
      }

      // Re-attach to grid
      productsGrid.innerHTML = '';
      filtered.forEach(p => productsGrid.appendChild(p));
    }

    categoryFilter.addEventListener('change', filterAndSort);
    sortFilter.addEventListener('change', filterAndSort);
  }

  // Optional: Add to Cart alert (demo)
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Item added to cart! 🛒');
    });
  });
});
// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Simple cart count example (demo only)
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  const cartCount = document.querySelector('.cart-count');
  let count = 0;

  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      count++;
      cartCount.textContent = count;
      btn.textContent = "Added ✓";
      btn.style.background = "#27ae60";
      setTimeout(() => {
        btn.textContent = "Add to Cart";
        btn.style.background = "#ff9f1a";
      }, 1500);
    });
  });
});
// =============================================
// 1. Mobile Menu Toggle
// =============================================
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
  });
}

// =============================================
// 2. Cart Functionality (Add to Cart + Count)
// =============================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const cartCountElement = document.querySelector('.cart-count');
  if (cartCountElement) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
  }
}

function addToCart(product) {
  const existingItem = cart.find(item => item.name === product.name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  
  // Optional: chhota sa feedback
  alert(`${product.name} cart mein add ho gaya! 🛒`);
}

// All "Add to Cart" buttons ko handle karo
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    if (!card) return;

    const name = card.querySelector('h3').textContent.trim();
    const priceText = card.querySelector('.price').textContent.trim();
    const price = parseInt(priceText.replace('₹', '').replace(',', '')) || 0;
    const imgSrc = card.querySelector('img').src;

    const product = { name, price, img: imgSrc };
    addToCart(product);
  });
});

// Page load pe cart count update
updateCartCount();


// =============================================
// 3. Product Filtering & Sorting (product.html ke liye)
// =============================================
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const productsGrid = document.getElementById('productsGrid');

function filterAndSortProducts() {
  if (!productsGrid) return; // agar product page nahi hai to skip

  let products = Array.from(productsGrid.querySelectorAll('.product-card'));

  // Category filter
  const selectedCategory = categoryFilter?.value || 'all';
  if (selectedCategory !== 'all') {
    products = products.filter(card => 
      card.dataset.category === selectedCategory
    );
  }

  // Sorting
  const sortValue = sortFilter?.value || 'default';
  if (sortValue === 'price-low') {
    products.sort((a, b) => {
      const priceA = parseInt(a.dataset.price) || 0;
      const priceB = parseInt(b.dataset.price) || 0;
      return priceA - priceB;
    });
  } else if (sortValue === 'price-high') {
    products.sort((a, b) => {
      const priceA = parseInt(a.dataset.price) || 0;
      const priceB = parseInt(b.dataset.price) || 0;
      return priceB - priceA;
    });
  }

  // Grid ko clear aur naye order mein daalo
  productsGrid.innerHTML = '';
  products.forEach(card => productsGrid.appendChild(card));
}

// Filters pe change hone par run karo
if (categoryFilter) categoryFilter.addEventListener('change', filterAndSortProducts);
if (sortFilter) sortFilter.addEventListener('change', filterAndSortProducts);


// =============================================
// 4. Contact Form Simple Handling (demo)
// =============================================
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const message = contactForm.querySelector('textarea').value;

    if (name && email && phone && message) {
      alert(`Shukriya ${name}! Aapka message hum tak pohanch gaya.\n\nHum jald jawab denge! 🎉`);
      contactForm.reset();
    } else {
      alert('Please saare fields bhar den!');
    }
  });
}

// Console message for fun
console.log("Toyo Toys JS loaded! Bachchon ke liye masti shuru 🧸🚀");
// first.js
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle (agar header me hamburger menu hai)
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Simple cart counter example (real mein localStorage se better hota hai)
  let cartCount = 0;
  const cartSpan = document.querySelector(".cart-count");

  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      cartCount++;
      cartSpan.textContent = cartCount;
      alert("Item added to cart! 🛒");
    });
  });
});

  document.addEventListener("DOMContentLoaded", function() {
    // موجودہ صفحہ کا نام (مثلاً "about.html" یا "index.html")
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // تمام nav لنکس حاصل کریں
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
      // لنک کا href حاصل کریں
      const href = link.getAttribute('href');
      
      // اگر href موجودہ صفحہ سے میچ کرے تو active لگائیں
      if (href === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');  // باقیوں سے ہٹائیں
      }
    });
  });
