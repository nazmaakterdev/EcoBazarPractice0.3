
// Top Header: Live Currency Converter (BDT <-> USD) & Language Alert
document.addEventListener('DOMContentLoaded', () => {
  const currencySelect = document.getElementById('currencySelect');
  const languageSelect = document.getElementById('languageSelect');
  const exchangeRate = 120; // 1 USD = 120 BDT

  if (currencySelect) {
    currencySelect.addEventListener('change', function () {
      const selectedCurrency = this.value;
      
      // Convert all product card prices
      document.querySelectorAll('.product-item').forEach(item => {
        const bdtPrice = parseFloat(item.getAttribute('data-price')) || 0;
        const priceEl = item.querySelector('.price-box strong');
        if (priceEl && bdtPrice > 0) {
          if (selectedCurrency === 'USD') {
            priceEl.innerText = `$${(bdtPrice / exchangeRate).toFixed(2)}`;
          } else {
            priceEl.innerText = `৳${bdtPrice.toFixed(2)}`;
          }
        }
      });

      // Convert header cart total price
      const savedTotalBdt = parseFloat(localStorage.getItem('ecobazar_total')) || 0;
      const cartTotalEl = document.querySelector('.cartText span');
      if (cartTotalEl) {
        if (selectedCurrency === 'USD') {
          cartTotalEl.innerText = `$${(savedTotalBdt / exchangeRate).toFixed(2)}`;
        } else {
          cartTotalEl.innerText = `৳${savedTotalBdt.toFixed(2)}`;
        }
      }
    });
  }

  if (languageSelect) {
    languageSelect.addEventListener('change', function () {
      alert(`Language switched to: ${this.value === 'BN' ? 'বাংলা (Bengali)' : 'English'}`);
    });
  }
});

// banner slider
$(document).ready(function(){
  $('.bannerSlider').slick({
    autoplay: true,
  autoplaySpeed: 2000,
  prevArrow:'#banner .leftArrow',
  nextArrow:'#banner .rightArrow',
  dots:true,
  });
// Timmer 
  let days = document.getElementById("days");
let hours = document.getElementById("hours");
let mins = document.getElementById("mins");
let secs = document.getElementById("secs");

let countDownDate = new Date("August 31, 2027 23:59:59").getTime();

let countdown = setInterval(function () {

  let now = new Date().getTime();
  let distance = countDownDate - now;

  let day = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hour = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minute = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let second = Math.floor((distance % (1000 * 60)) / 1000);

  days.innerText = day;
  hours.innerText = hour;
  mins.innerText = minute;
  secs.innerText = second;

}, 1000);


// Hero Banner "70% OFF" Badge Click Offer
document.addEventListener('click', function (e) {
  const offerBadge = e.target.closest('#banner .offerCard');
  if (offerBadge) {
    localStorage.setItem('ecobazar_promo', 'ECO70');
    alert('Mega Offer Unlocked! Use code "ECO70" at checkout to get up to 70% OFF on fresh organic food!');
  }
});

// features Products slider

$('.multiple-featurs').slick({
  autoplay: true,
  autoplaySpeed: 2000,
  prevArrow:'#featurs .leftArrow',
  nextArrow:'#featurs .rightArrow',
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: true,

    responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 576,
            settings: {
                slidesToShow: 1
            }
        }
    ]
});
//testimonial

$('.testimonialSlider').slick({
    autoplay: true,
  autoplaySpeed: 2000,
  arrows: true,
    slidesToShow:3,
    slidesToScroll: 1,
    prevArrow:'#testimonial .leftArrow',
  nextArrow:'#testimonial .rightArrow',
   responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 576,
            settings: {
                slidesToShow: 1
            }
        }
    ]
  
})
// video add

$(document).ready(function () {

    $('.venobox').venobox();

});		
});

//copy right

document.addEventListener("DOMContentLoaded", function () {
    const yearSpan = document.getElementById("copyright-year");
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }
});

// Footer Interactive Functionality
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Newsletter Form Submission (Prevents page reload & shows confirmation)
  const newsletterForm = document.querySelector('#footer .footerEmail form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const emailValue = emailInput.value.trim();

      if (emailValue === '') {
        alert('Please enter your email address.');
        return;
      }

      alert(`Thank you for subscribing with "${emailValue}"!`);
      emailInput.value = ''; // Clear input after submit
    });
  }

  // 2. Auto-Update Copyright Year
  const yearSpan = document.getElementById('copyright-year');
  if (yearSpan) {
    yearSpan.innerText = new Date().getFullYear();
  }

});

// Dynamic Shopping Cart Counter & Total Price Update
document.addEventListener('DOMContentLoaded', () => {
  const cartQtyEl = document.querySelector('.cartIcon .cartQty');
  const cartTotalEl = document.querySelector('.cartText span');

  // Initialize starting quantity and total price (starts at 0 and ৳0.00)
  let totalQty = parseInt(localStorage.getItem('ecobazar_qty')) || 0;
  let totalPrice = parseFloat(localStorage.getItem('ecobazar_total')) || 0;

  function updateHeaderCart() {
    if (cartQtyEl) cartQtyEl.innerText = totalQty;
    if (cartTotalEl) cartTotalEl.innerText = `৳${totalPrice.toFixed(2)}`;
  }

  // Update header on page load
  updateHeaderCart();

  // Add to Cart button click event on product cards
  document.querySelectorAll('.addToCard').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      
      const itemWrapper = this.closest('.product-item');
      const card = this.closest('.productCard');
      const title = card.querySelector('.product-title')?.innerText || 'Product';
    //   const price = parseFloat(itemWrapper?.getAttribute('data-price')) || 0;
    const priceText = card.querySelector('.price-box strong, strong')?.innerText.replace(/[^0-9.]/g, '') || '0';
const price = parseFloat(itemWrapper?.getAttribute('data-price')) || parseFloat(priceText) || 0;


      // Increment quantity & add product price
      totalQty += 1;
      totalPrice += price;

      // Save to localStorage & update header UI
      localStorage.setItem('ecobazar_qty', totalQty);
      localStorage.setItem('ecobazar_total', totalPrice.toFixed(2));
      updateHeaderCart();

      alert(`"${title}" added to cart! Total: ৳${totalPrice.toFixed(2)}`);
    });
  });
});

// ==================== Global Wishlist, Quick View & Home Product Tabs (app.js) ====================
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Home Page Product Category Tabs ("All", "Vegetable", "Fruit", "Meat & Fish", "View All")
  const productTabs = document.querySelectorAll('#products .productNav ul li');
  const homeProducts = document.querySelectorAll('#products .product-item');

  if (productTabs.length > 0 && homeProducts.length > 0) {
    productTabs.forEach(tab => {
      tab.addEventListener('click', function (e) {
        const linkText = this.textContent.trim();
        
        // Redirect to shop.html if "View All" is clicked
        if (linkText.toLowerCase() === 'view all') {
          window.location.href = 'shop.html';
          return;
        }

        e.preventDefault();
        productTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        homeProducts.forEach(card => {
          const itemCat = (card.getAttribute('data-category') || '').toLowerCase();
          if (linkText.toLowerCase() === 'all' || itemCat.includes(linkText.toLowerCase())) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 2. Global Wishlist Heart Toggle (Works on both Home & Shop pages)
  document.addEventListener('click', function (e) {
    const wishBtn = e.target.closest('.quickLinks li:first-child a');
    if (wishBtn) {
      e.preventDefault();
      wishBtn.classList.toggle('wishlist-active');
    }
  });

  // 3. Global Quick View Modal Trigger (Works on both Home & Shop pages)
  document.addEventListener('click', function (e) {
    const viewBtn = e.target.closest('.quickLinks li:nth-child(2) a');
    if (viewBtn) {
      e.preventDefault();
      const card = viewBtn.closest('.productCard');
      if (!card) return;

      const title = card.querySelector('.product-title')?.innerText || 'Product';
      const price = card.querySelector('.price-box strong, strong')?.innerText || '';
      const imgSrc = card.querySelector('.thumnail img.front')?.src || '';

      const modalTitle = document.getElementById('qvTitle');
      const modalPrice = document.getElementById('qvPrice');
      const modalImg = document.getElementById('qvImg');

      if (modalTitle) modalTitle.innerText = title;
      if (modalPrice) modalPrice.innerText = price;
      if (modalImg) modalImg.src = imgSrc;

      const modalEl = document.getElementById('quickViewModal');
      if (modalEl && typeof bootstrap !== 'undefined') {
        new bootstrap.Modal(modalEl).show();
      }
    }
  });

});
// Quick View Modal "Add to Cart" Button Functionality
document.addEventListener('click', function (e) {
  const qvCartBtn = e.target.closest('#qvAddToCartBtn');
  if (qvCartBtn) {
    const title = document.getElementById('qvTitle')?.innerText || 'Product';
    const priceText = document.getElementById('qvPrice')?.innerText.replace(/[^0-9.]/g, '') || '0';
    const price = parseFloat(priceText) || 0;

    let totalQty = (parseInt(localStorage.getItem('ecobazar_qty')) || 0) + 1;
    let totalPrice = (parseFloat(localStorage.getItem('ecobazar_total')) || 0) + price;

    localStorage.setItem('ecobazar_qty', totalQty);
    localStorage.setItem('ecobazar_total', totalPrice.toFixed(2));

    const cartQtyEl = document.querySelector('.cartIcon .cartQty');
    const cartTotalEl = document.querySelector('.cartText span');
    if (cartQtyEl) cartQtyEl.innerText = totalQty;
    if (cartTotalEl) cartTotalEl.innerText = `৳${totalPrice.toFixed(2)}`;

    alert(`"${title}" added to cart!`);
  }
});


// AJAX-Style Live Product Search in Header
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('globalSearchInput');
  const searchDropdown = document.getElementById('liveSearchResults');
  const searchForm = document.getElementById('globalSearchForm');

  // Product catalog data for instant search across all pages
  const productsCatalog = [
    { name: 'Big Potatoes', price: '৳14.99', img: './assets/images/shop/products/potato1.png', url: 'shop.html' },
    { name: 'Chanise Cabbage', price: '৳114.99', img: './assets/images/shop/products/bokChoi.png', url: 'shop.html' },
    { name: 'Sweet Corn', price: '৳220.99', img: './assets/images/shop/products/corn1.png', url: 'shop.html' },
    { name: 'Eggplant', price: '৳150.99', img: './assets/images/shop/products/eggplant.png', url: 'shop.html' },
    { name: 'Fresh Cauliflower', price: '৳55.99', img: './assets/images/shop/products/cauliFlower.png', url: 'shop.html' },
    { name: 'Green Apple', price: '৳300.50', img: './assets/images/products/redApple.png', url: 'shop.html' },
    { name: 'Surjapur Mango', price: '৳180.00', img: './assets/images/shop/products/mango1.png', url: 'shop.html' },
    { name: 'Red Capsicum', price: '৳80.99', img: './assets/images/shop/products/capsicum1.png', url: 'shop.html' }
  ];

  if (searchInput && searchDropdown) {
    searchInput.addEventListener('input', function () {
      const query = this.value.trim().toLowerCase();
      if (query.length === 0) {
        searchDropdown.style.display = 'none';
        return;
      }

      const matches = productsCatalog.filter(p => p.name.toLowerCase().includes(query));
      
      if (matches.length > 0) {
        searchDropdown.innerHTML = matches.map(item => `
          <a href="${item.url}" class="live-search-item">
            <img src="${item.img}" alt="${item.name}">
            <div>
              <div class="fw-medium small">${item.name}</div>
              <div class="text-success fw-semibold small">${item.price}</div>
            </div>
          </a>
        `).join('');
      } else {
        searchDropdown.innerHTML = `<div class="p-3 text-muted small text-center">No products found for "${this.value}"</div>`;
      }
      searchDropdown.style.display = 'block';
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.searchField')) {
        searchDropdown.style.display = 'none';
      }
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (searchInput && searchInput.value.trim() !== '') {
        window.location.href = 'shop.html';
      }
    });
  }
});

// Your original working timer (with a simple safety check for shop.html)
let days = document.getElementById("days");
let hours = document.getElementById("hours");
let mins = document.getElementById("mins");
let secs = document.getElementById("secs");

if (days && hours && mins && secs) {
  let countDownDate = new Date("August 31, 2027 23:59:59").getTime();

  let countdown = setInterval(function () {
    let now = new Date().getTime();
    let distance = countDownDate - now;

    let day = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hour = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minute = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let second = Math.floor((distance % (1000 * 60)) / 1000);

    days.innerText = day;
    hours.innerText = hour;
    mins.innerText = minute;
    secs.innerText = second;
  }, 1000);
}





