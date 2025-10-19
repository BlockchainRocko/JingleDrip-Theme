/* Product Filtering and Sorting */

(function() {
  'use strict';

  // Handle collection filtering
  const filterButtons = document.querySelectorAll('[data-filter]');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Get filter value
      const filter = this.dataset.filter;
      const collection = this.dataset.collection;
      
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Redirect to filtered collection
      if (filter === 'all') {
        window.location.href = '/collections/all';
      } else if (collection) {
        window.location.href = '/collections/' + collection;
      }
    });
  });

  // Handle sort dropdown
  const sortSelect = document.getElementById('SortBy');
  
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      const url = new URL(window.location.href);
      url.searchParams.set('sort_by', this.value);
      window.location.href = url.toString();
    });
  }

  // Price range filter
  const priceFilter = document.getElementById('price-filter');
  
  if (priceFilter) {
    priceFilter.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const minPrice = this.querySelector('[name="price_min"]').value;
      const maxPrice = this.querySelector('[name="price_max"]').value;
      
      const url = new URL(window.location.href);
      if (minPrice) url.searchParams.set('price_min', minPrice);
      if (maxPrice) url.searchParams.set('price_max', maxPrice);
      
      window.location.href = url.toString();
    });
  }

})();
