// Get the canvas element and its 2D drawing context
const canvas = document.getElementById('vaultCanvas');
const ctx = canvas.getContext('2d');

// Set the canvas size to fill the entire browser window
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Array to hold the "dot" objects representing thoughts on the canvas
const dots = [];
const dotCount = 500;  // Total number of dots to create
const maxRadius = canvas.width / 8;  // Maximum radius distance from center for dots

// Array of blue color shades with varying opacity for visual effect
const blueShades = [
  'rgba(55, 110, 255, 0.8)',
  'rgba(49, 100, 240, 0.75)',
  'rgba(45, 90, 220, 0.7)',
  'rgba(40, 80, 200, 0.65)',
  'rgba(35, 70, 180, 0.6)',
];

// Titles corresponding to each thought node, used as keys and tooltip labels
const exampleTitles = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];

// Data object holding detailed information for each thought node
const ventureDetailsData = {
  '01': {
    title: 'A question of gratitude',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220', // Placeholder image
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220', // Placeholder image
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',  // Placeholder PDF link
  },
  '02': {
    title: 'Ironics of thinking about the thoughts',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '03': {
    title: 'My take on integrity',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '04': {
    title: 'The intrigue of building underground',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '05': {
    title: 'A world without traffic lights?',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '06': {
    title: 'The currencies of progress',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '07': {
    title: 'Why I love boxing',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '08': {
    title: 'Why I love movies',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '09': {
    title: 'Why I hate movies',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '10': {
    title: '???',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
};

// Initialize dots with random properties to scatter around the center
for (let i = 0; i < dotCount; i++) {
  const radius = Math.random() * 5 + 2;  // Dot size between 2 and 7
  const angle = Math.random() * Math.PI * 2;  // Random starting angle (0 to 2π)
  const distance = Math.random() * maxRadius;  // Random distance from center within maxRadius
  const color = blueShades[Math.floor(Math.random() * blueShades.length)];  // Random shade of blue
  const title = exampleTitles[i % exampleTitles.length];  // Cycle titles repeatedly

  // Store dot data with position placeholders (x,y)
  dots.push({ angle, distance, radius, color, title, x: 0, y: 0 });
}

// Tracks which dot is currently hovered by the mouse, -1 means none
let hoveredDotIndex = -1;

// Create tooltip element for displaying dot titles on hover
const tooltip = document.createElement('div');
tooltip.style.position = 'fixed';
tooltip.style.padding = '6px 14px';
tooltip.style.background = 'rgba(199, 209, 216, 0.9)';
tooltip.style.color = '#041725ff';
tooltip.style.border = '1px solid rgba(173, 216, 230, 0.2)';
tooltip.style.backdropFilter = 'blur(10px)';
tooltip.style.fontFamily = `'JetBrains Mono', monospace`;
tooltip.style.fontSize = '12px';
tooltip.style.letterSpacing = '0.5px';
tooltip.style.textTransform = 'uppercase';
tooltip.style.borderRadius = '8px';
tooltip.style.boxShadow = '0 8px 20px rgba(0, 255, 255, 0.05)';
tooltip.style.pointerEvents = 'none';  // Ignore mouse events so tooltip doesn't block interaction
tooltip.style.opacity = '0';  // Start hidden
tooltip.style.transition = 'opacity 0.3s ease, transform 0.2s ease';  // Smooth fade in/out
tooltip.style.whiteSpace = 'nowrap';  // Keep text in one line
tooltip.style.zIndex = '10000';  // Ensure tooltip is on top of other elements

// Add the tooltip div to the body so it can be positioned absolutely
document.body.appendChild(tooltip);

// Mouse move event to detect if hovering over a dot and position tooltip
canvas.addEventListener('mousemove', e => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  hoveredDotIndex = -1;  // Reset hovered index each move

  // Check distance from mouse to each dot
  for (let i = 0; i < dots.length; i++) {
    const dx = mouseX - dots[i].x;
    const dy = mouseY - dots[i].y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // If mouse is within 15 pixels of a dot, consider it hovered
    if (dist < 15) {
      hoveredDotIndex = i;
      break;
    }
  }

  if (hoveredDotIndex !== -1) {
    // Show tooltip with hovered dot's title
    tooltip.textContent = dots[hoveredDotIndex].title;
    tooltip.style.opacity = '1';

    // Position tooltip slightly offset from the dot
    let left = dots[hoveredDotIndex].x + 10;
    let top = dots[hoveredDotIndex].y - 30;

    // Prevent tooltip from overflowing right edge of viewport
    if (left + tooltip.offsetWidth > window.innerWidth) {
      left = window.innerWidth - tooltip.offsetWidth - 10;
    }
    if (left < 10) left = 10;  // Keep tooltip inside left boundary

    // If tooltip goes above viewport top, position below the dot instead
    if (top < 10) top = dots[hoveredDotIndex].y + 20;

    // Apply calculated tooltip position
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  } else {
    // Hide tooltip if no dot is hovered
    tooltip.style.opacity = '0';
  }
});

// Main animation loop: clears canvas and redraws dots each frame with updated positions
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Create radial gradient background from center fading to transparent
  const gradient = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, 0,
    canvas.width / 2, canvas.height / 2, maxRadius
  );
  gradient.addColorStop(0, 'rgba(49, 114, 255, 0.2)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw each dot on the canvas
  dots.forEach((dot, i) => {
    dot.angle += 0.002;  // Slowly rotate each dot around center

    // Calculate dot's x and y position based on angle and distance from center
    dot.x = canvas.width / 2 + Math.cos(dot.angle) * dot.distance;
    dot.y = canvas.height / 2 + Math.sin(dot.angle) * dot.distance;

    ctx.fillStyle = dot.color;
    ctx.shadowColor = dot.color;

    if (i === hoveredDotIndex) {
      // Highlight hovered dot with larger radius and stronger shadow
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius * 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw the original dot circle on top
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Normal dot rendering with smaller shadow
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });

  // Request the next animation frame for smooth looping
  requestAnimationFrame(animate);
}

// Start the animation loop
animate();

// Handle click events on canvas to show overlay with thought details
canvas.addEventListener('click', e => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  let clickedDotIndex = -1;

  // Find which dot was clicked based on distance from mouse
  for (let i = 0; i < dots.length; i++) {
    const dx = mouseX - dots[i].x;
    const dy = mouseY - dots[i].y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 15) {
      clickedDotIndex = i;
      break;
    }
  }

  if (clickedDotIndex !== -1) {
    // Get key (title) of clicked dot and its data
    const key = dots[clickedDotIndex].title;
    const venture = ventureDetailsData[key];

    // Get overlay elements for displaying details
    const overlay = document.getElementById('ventureOverlay');
    const details = document.getElementById('ventureDetails');

    if (venture) {
      // Populate overlay with thought details, images, and a PDF button
      details.innerHTML = `
        <div class="venture-header">
          <h2>${venture.title}</h2>
        </div>
        <div class="venture-body">
          <p>${venture.description}</p>
          <div class="images-container">
            <img src="${venture.image1 || ''}" alt="Image 1" class="venture-image left"> 
            <img src="${venture.image2 || ''}" alt="Image 2" class="venture-image right">
          </div>
        </div>
        <div class="venture-footer">
          <button id="venturePdfBtn" type="button">View Full Idea</button>
        </div>
      `;

      // Add event listener to the PDF button to open the PDF link in a new tab
      const pdfBtn = document.getElementById('venturePdfBtn');
      if (pdfBtn && venture.pdfUrl) {
        pdfBtn.addEventListener('click', () => {
          window.open(venture.pdfUrl, '_blank', 'noopener');
        });
      }
    } else {
      // Fallback content if no data available
      details.innerHTML = '<p>Information coming soon...</p>';
    }

    // Show the overlay
    overlay.classList.add('show');

    // Hide tooltip when overlay is open
    tooltip.style.opacity = '0';
  }
});

// Close overlay when clicking close button
document.querySelector('.close-btn').addEventListener('click', () => {
  document.getElementById('ventureOverlay').classList.remove('show');
});

// Close overlay on Escape key press
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('ventureOverlay').classList.remove('show');
  }
});
