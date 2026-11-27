// Direct Click Listener for ".shop-now-btn"
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.shop-now-btn');
  if (btn) {
    e.preventDefault();
    localStorage.setItem('ecobazar_promo', 'ECO79');

    const productSection = document.getElementById('shop-product') || document.querySelector('.products');
    productSection?.scrollIntoView({ behavior: 'smooth' });

    btn.innerHTML = 'Offer Unlocked (ECO79) ✓';
    alert('Congratulations! Promo code "ECO79" has been unlocked for 79% discount on your first order.');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const productGrid = document.querySelector('.products .row');
  const productItems = Array.from(document.querySelectorAll('.product-item'));
  const resultsCount = document.querySelector('.results-text span');

  const categoryRadios = document.querySelectorAll('input[name="category"]');
  const priceRange = document.querySelector('.custom-range');
  const priceDisplay = document.querySelector('.price-text strong');
  const ratingCheckboxes = document.querySelectorAll('.rating-list input[type="checkbox"]');
  const tags = document.querySelectorAll('.tag-item');
  const sortSelect = document.getElementById('sortSelect');

  let activeTag = '';

  // Master Filter Function
  function filterProducts() {
    // 1. Selected Category
    let selectedCategory = '';
    categoryRadios.forEach(radio => {
      if (radio.checked) {
        selectedCategory = radio.parentElement.textContent.replace(/\(\d+\)/g, '').trim().toLowerCase();
      }
    });

    // 2. Selected Max Price
    const maxPrice = priceRange ? parseFloat(priceRange.value) : 1000;

    // 3. Selected Ratings
    const selectedRatings = [];
    ratingCheckboxes.forEach((cb, index) => {
      if (cb.checked) {
        selectedRatings.push(5 - index);
      }
    });

    let visibleCount = 0;

    productItems.forEach(item => {
      const itemCategory = (item.getAttribute('data-category') || '').toLowerCase();
      const itemPrice = parseFloat(item.getAttribute('data-price') || 0);
      const itemRating = parseInt(item.getAttribute('data-rating') || 5);
      const itemTags = (item.getAttribute('data-tags') || '').toLowerCase();

      // Match conditions
      const matchCategory = !selectedCategory || selectedCategory === 'all' || itemCategory.includes(selectedCategory);
      const matchPrice = itemPrice <= maxPrice;
      const matchRating = selectedRatings.length === 0 || selectedRatings.some(r => itemRating >= r);
      const matchTag = activeTag === '' || itemTags.includes(activeTag);

      if (matchCategory && matchPrice && matchRating && matchTag) {
        item.style.display = ''; // Restores default Bootstrap grid layout properly
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });

    if (resultsCount) {
      resultsCount.innerText = visibleCount;
    }
  }

  // Price Slider Live Event
  if (priceRange) {
    priceRange.addEventListener('input', function () {
      if (priceDisplay) {
        priceDisplay.innerText = `৳50 — ৳${this.value}`;
      }
      filterProducts();
    });
  }

    // Category & Rating Events (Allows only one rating checkbox at a time)
  categoryRadios.forEach(radio => radio.addEventListener('change', filterProducts));
  
  ratingCheckboxes.forEach(cb => {
    cb.addEventListener('change', function () {
      if (this.checked) {
        ratingCheckboxes.forEach(other => {
          if (other !== this) other.checked = false;
        });
      }
      filterProducts();
    });
  });


  // Popular Tag Events
  tags.forEach(tag => {
    tag.addEventListener('click', function () {
      const clickedTag = this.innerText.trim().toLowerCase();
      if (activeTag === clickedTag) {
        activeTag = '';
        this.classList.remove('active');
      } else {
        tags.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        activeTag = clickedTag;
      }
      filterProducts();
    });
  });

  // Sort By Dropdown
  if (sortSelect && productGrid) {
    sortSelect.addEventListener('change', function () {
      const sortValue = this.value;
      const sortedItems = [...productItems].sort((a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price') || 0);
        const priceB = parseFloat(b.getAttribute('data-price') || 0);
        const ratingA = parseInt(a.getAttribute('data-rating') || 0);
        const ratingB = parseInt(b.getAttribute('data-rating') || 0);

        if (sortValue === '1') return priceA - priceB;
        if (sortValue === '2') return priceB - priceA;
        if (sortValue === '3') return ratingB - ratingA;
        return 0;
      });
      sortedItems.forEach(item => productGrid.appendChild(item));
    });
  }
});
// Standalone Breadcrumb Interactive Navigation
document.addEventListener('DOMContentLoaded', () => {
  const bcCategories = document.getElementById('bcCategories');
  const bcCurrentCategory = document.getElementById('bcCurrentCategory');
  const categoryRadios = document.querySelectorAll('input[name="category"]');

  // Clicking "Categories" resets category selection and shows all products
  if (bcCategories) {
    bcCategories.addEventListener('click', (e) => {
      e.preventDefault();
      categoryRadios.forEach(radio => {
        radio.checked = false;
      });
      if (bcCurrentCategory) {
        bcCurrentCategory.innerText = 'All Products';
      }
      // Show all product items
      document.querySelectorAll('.product-item').forEach(item => {
        item.style.display = '';
      });
      const resultsCount = document.querySelector('.results-text span');
      if (resultsCount) {
        resultsCount.innerText = document.querySelectorAll('.product-item').length;
      }
    });
  }

  // Clicking "Vegetables" (or current active text) filters only that category
  if (bcCurrentCategory) {
    bcCurrentCategory.style.cursor = 'pointer';
    bcCurrentCategory.addEventListener('click', () => {
      const targetCat = bcCurrentCategory.innerText.trim().toLowerCase();
      categoryRadios.forEach(radio => {
        const labelText = radio.parentElement.textContent.replace(/\(\d+\)/g, '').trim().toLowerCase();
        if (labelText === targetCat) {
          radio.checked = true;
          radio.dispatchEvent(new Event('change')); // Triggers main filter
        }
      });
    });
  }

  // Sync Breadcrumb text when user clicks any sidebar category
  categoryRadios.forEach(radio => {
    radio.addEventListener('change', function () {
      const catName = this.parentElement.textContent.replace(/\(\d+\)/g, '').trim();
      if (bcCurrentCategory) {
        bcCurrentCategory.innerText = catName;
      }
    });
  });
});

// Wishlist, Quick View & Add to Cart Actions
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Wishlist Toggle (Turns Heart Red on Click)
  document.querySelectorAll('.quickLinks li:first-child a').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      this.classList.toggle('wishlist-active');
    });
  });

  // 2. Quick View Modal (Shows Product Image & Price in Popup)
  const qvModalElement = document.getElementById('quickViewModal');
  if (qvModalElement) {
    const qvModal = new bootstrap.Modal(qvModalElement);
    
    document.querySelectorAll('.quickLinks li:last-child a').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.productCard');
        const title = card.querySelector('.product-title')?.innerText || 'Product';
        const price = card.querySelector('.price-box strong')?.innerText || '';
        const imgSrc = card.querySelector('.thumnail img.front')?.getAttribute('src') || '';

        document.getElementById('qvTitle').innerText = title;
        document.getElementById('qvPrice').innerText = price;
        document.getElementById('qvImage').setAttribute('src', imgSrc);

        qvModal.show();
      });
    });
  }

});

// Shop Pagination with Working Prev (<) and Next (>) Buttons
document.addEventListener('DOMContentLoaded', () => {
  const allCards = Array.from(document.querySelectorAll('.product-item'));
  const paginationContainer = document.querySelector('.shop-pagination');
  const itemsPerPage = 6; // Cards per page
  let currentPage = 1;

  if (!paginationContainer || allCards.length === 0) return;

  function showPage(page) {
    const totalPages = Math.ceil(allCards.length / itemsPerPage);
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    currentPage = page;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    // Show only current page cards
    allCards.forEach((card, index) => {
      if (index >= startIndex && index < endIndex) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });

    renderButtons(totalPages);
  }

  function renderButtons(totalPages) {
    paginationContainer.innerHTML = '';

    // Previous Button (<)
    const prevLi = document.createElement('li');
    prevLi.className = `page-item ${currentPage === 1 ? 'disabled' : ''}`;
    prevLi.innerHTML = `<a class="page-link" href="#">&lsaquo;</a>`;
    prevLi.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentPage > 1) {
        showPage(currentPage - 1);
        document.getElementById('shop-product')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
    paginationContainer.appendChild(prevLi);

    // Page Number Buttons (1, 2, 3...) - Hover effect only, no fixed green
    for (let i = 1; i <= totalPages; i++) {
      const pageLi = document.createElement('li');
      pageLi.className = 'page-item';
      pageLi.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      pageLi.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(i);
        document.getElementById('shop-product')?.scrollIntoView({ behavior: 'smooth' });
      });
      paginationContainer.appendChild(pageLi);
    }

    // Next Button (>)
    const nextLi = document.createElement('li');
    nextLi.className = `page-item ${currentPage === totalPages ? 'disabled' : ''}`;
    nextLi.innerHTML = `<a class="page-link" href="#">&rsaquo;</a>`;
    nextLi.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentPage < totalPages) {
        showPage(currentPage + 1);
        document.getElementById('shop-product')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
    paginationContainer.appendChild(nextLi);
  }

  // Start on Page 1
  showPage(1);
});
// Sort By Dropdown Functionality (Works seamlessly with Pagination)
if (sortSelect && productGrid) {
  sortSelect.addEventListener('change', function () {
    const sortValue = this.value;
    const currentItems = Array.from(document.querySelectorAll('.product-item'));

    const sortedItems = currentItems.sort((a, b) => {
      const priceA = parseFloat(a.getAttribute('data-price') || 0);
      const priceB = parseFloat(b.getAttribute('data-price') || 0);
      const ratingA = parseInt(a.getAttribute('data-rating') || 0);
      const ratingB = parseInt(b.getAttribute('data-rating') || 0);

      if (sortValue === '1') return priceA - priceB; // Price: Low to High
      if (sortValue === '2') return priceB - priceA; // Price: High to Low
      if (sortValue === '3') return ratingB - ratingA; // Highest Rating
      return 0; // Default Latest
    });

    // Re-append sorted cards into the grid
    sortedItems.forEach((item, index) => {
      productGrid.appendChild(item);
      // Show first 6 cards (Page 1) after sorting
      item.style.display = index < 6 ? '' : 'none';
    });
  });
}
// Interactive Functionality for Sidebar ".shop-now-btn"
document.addEventListener('DOMContentLoaded', () => {
  const shopNowBtn = document.querySelector('.sidebar-banner .shop-now-btn');

  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function (e) {
      e.preventDefault();

      // 1. Save promo code to localStorage for checkout
      localStorage.setItem('ecobazar_promo', 'ECO79');

      // 2. Smoothly scroll to the product grid
      const productSection = document.getElementById('shop-product') || document.querySelector('.products');
      productSection?.scrollIntoView({ behavior: 'smooth' });

      // 3. Reset any active category filters so user sees all available products
      document.querySelectorAll('input[name="category"]').forEach(r => r.checked = false);
      const allCards = document.querySelectorAll('.product-item');
      allCards.forEach((card, index) => {
        card.style.display = index < 6 ? '' : 'none'; // Show Page 1 products
      });

      const resultsCount = document.querySelector('.results-text span');
      if (resultsCount) resultsCount.innerText = allCards.length;

      // 4. Visual feedback on button & alert message
      this.innerHTML = 'Offer Unlocked (ECO79) ✓';
      alert('Congratulations! Promo code "ECO79" has been unlocked for 79% discount on your first order.');
    });
  }
});


