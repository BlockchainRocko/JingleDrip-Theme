/* Countdown Timer */

(function() {
  'use strict';

  const countdownTimers = document.querySelectorAll('#countdown-timer');
  
  countdownTimers.forEach(timer => {
    const deadline = new Date(timer.dataset.deadline).getTime();
    
    function updateCountdown() {
      const now = new Date().getTime();
      const distance = deadline - now;
      
      if (distance < 0) {
        timer.innerHTML = '<div class=\"text-2xl font-black text-yellow-400\"> Happy Holidays! </div>';
        return;
      }
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      // Update DOM
      const daysEl = timer.querySelector('.countdown-days');
      const hoursEl = timer.querySelector('.countdown-hours');
      const minutesEl = timer.querySelector('.countdown-minutes');
      const secondsEl = timer.querySelector('.countdown-seconds');
      
      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    // Update immediately and every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
  });

})();
