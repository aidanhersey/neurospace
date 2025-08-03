document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
  
    // Keep visible for 1s then fade out
    setTimeout(() => {
      loader.style.opacity = '0';
      
      // Remove from flow after fade out 0.7s
      setTimeout(() => {
        loader.style.display = 'none';
      }, 700);
  
    }, 1000);
  });