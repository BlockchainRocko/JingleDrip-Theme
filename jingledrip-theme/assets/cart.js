/* Cart Functionality */

(function() {
  'use strict';

  // Update cart count in navigation
  function updateCartCount() {
    fetch('/cart.js')
      .then(response => response.json())
      .then(cart => {
        const cartCounts = document.querySelectorAll('.cart-count');
        cartCounts.forEach(count => {
          if (cart.item_count > 0) {
            count.textContent = cart.item_count;
            count.classList.remove('hidden');
          } else {
            count.classList.add('hidden');
          }
        });
      })
      .catch(error => console.error('Error updating cart:', error));
  }

  // Add to cart with AJAX
  document.addEventListener('submit', function(e) {
    if (e.target.classList.contains('product-form')) {
      e.preventDefault();
      
      const form = e.target;
      const formData = new FormData(form);
      
      fetch('/cart/add.js', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(item => {
        // Update cart count
        updateCartCount();
        
        // Show success message
        showNotification('Added to cart! 🔔', 'success');
        
        // Optionally open cart drawer
        // openCartDrawer();
      })
      .catch(error => {
        console.error('Error adding to cart:', error);
        showNotification('Error adding to cart', 'error');
      });
    }
  });

  // Show notification
  function showNotification(message, type) {
    const notification = document.createElement('div');
    
    // Build the class string properly
    let baseClasses = 'fixed top-24 right-4 z-50 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform transition-all duration-500';
    let typeClasses = type === 'success' 
      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-3 border-yellow-300' 
      : 'bg-red-600 text-white border-2 border-red-500';
    
    notification.className = baseClasses + ' ' + typeClasses;
    notification.textContent = message;
    notification.style.transform = 'translateX(400px)';
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(function() {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(function() {
      notification.style.transform = 'translateX(400px)';
      setTimeout(function() {
        notification.remove();
      }, 500);
    }, 3000);
  }

  // Initialize cart count on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateCartCount);
  } else {
    updateCartCount();
  }

  // Update quantity in cart
  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('cart-quantity')) {
      const line = e.target.dataset.line;
      const quantity = parseInt(e.target.value);
      
      fetch('/cart/change.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          line: line,
          quantity: quantity
        })
      })
      .then(response => response.json())
      .then(cart => {
        // Reload page to update cart
        location.reload();
      })
      .catch(error => {
        console.error('Error updating cart:', error);
      });
    }
  });

})();
