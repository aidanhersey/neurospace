
const canvas = document.getElementById('vaultCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const dots = [];
const dotCount = 500;
const maxRadius = canvas.width / 8;

const blueShades = [
  'rgba(55, 110, 255, 0.8)',
  'rgba(49, 100, 240, 0.75)',
  'rgba(45, 90, 220, 0.7)',
  'rgba(40, 80, 200, 0.65)',
  'rgba(35, 70, 180, 0.6)',
];

const exampleTitles = ['01', '02', '03', '04', '05'];

// essay data tied to each node
const ventureDetailsData = {
  '01': {
    title: 'Bob Dylan - contrarianism up close',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '02': {
    title: ' My thoughts on AI',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '03': {
    title: 'The toxicity of movieish sentiments',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '04': {
    title: 'Unregulated techy - the biggest threat to humanity',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '05': {
    title: '???',
    description: `
      Coming soon🚧
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  }
};

for (let i = 0; i < dotCount; i++) {
  const radius = Math.random() * 5 + 2;
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * maxRadius;
  const color = blueShades[Math.floor(Math.random() * blueShades.length)];
  const title = exampleTitles[i % exampleTitles.length]; // label loop

  dots.push({ angle, distance, radius, color, title, x: 0, y: 0 });
}

let hoveredDotIndex = -1;

// tooltip setup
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
tooltip.style.pointerEvents = 'none';
tooltip.style.opacity = '0';
tooltip.style.transition = 'opacity 0.3s ease, transform 0.2s ease';
tooltip.style.whiteSpace = 'nowrap';
tooltip.style.zIndex = '10000';

document.body.appendChild(tooltip);

// hover logic
canvas.addEventListener('mousemove', e => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  hoveredDotIndex = -1;

  for (let i = 0; i < dots.length; i++) {
    const dx = mouseX - dots[i].x;
    const dy = mouseY - dots[i].y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 15) {
      hoveredDotIndex = i;
      break;
    }
  }

  if (hoveredDotIndex !== -1) {
    tooltip.textContent = dots[hoveredDotIndex].title;
    tooltip.style.opacity = '1';

    let left = dots[hoveredDotIndex].x + 10;
    let top = dots[hoveredDotIndex].y - 30;

    if (left + tooltip.offsetWidth > window.innerWidth) {
      left = window.innerWidth - tooltip.offsetWidth - 10;
    }
    if (left < 10) left = 10;

    if (top < 10) top = dots[hoveredDotIndex].y + 20;

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  } else {
    tooltip.style.opacity = '0';
  }
});

// animation loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // bg glow
  const gradient = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, 0,
    canvas.width / 2, canvas.height / 2, maxRadius
  );
  gradient.addColorStop(0, 'rgba(49, 114, 255, 0.2)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // draw all dots
  dots.forEach((dot, i) => {
    dot.angle += 0.002;

    dot.x = canvas.width / 2 + Math.cos(dot.angle) * dot.distance;
    dot.y = canvas.height / 2 + Math.sin(dot.angle) * dot.distance;

    ctx.fillStyle = dot.color;
    ctx.shadowColor = dot.color;

    if (i === hoveredDotIndex) {
      // glow + size bump
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius * 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });

  requestAnimationFrame(animate);
}

animate();

// on click: show overlay
canvas.addEventListener('click', e => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  let clickedDotIndex = -1;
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
    const key = dots[clickedDotIndex].title;
    const venture = ventureDetailsData[key];

    const overlay = document.getElementById('ventureOverlay');
    const details = document.getElementById('ventureDetails');

    if (venture) {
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
          <button id="venturePdfBtn" type="button">View Full Essay</button>
        </div>
      `;

      // open PDF in new tab
      const pdfBtn = document.getElementById('venturePdfBtn');
      if (pdfBtn && venture.pdfUrl) {
        pdfBtn.addEventListener('click', () => {
          window.open(venture.pdfUrl, '_blank', 'noopener');
        });
      }
    } else {
      details.innerHTML = '<p>Information coming soon...</p>';
    }

    overlay.classList.add('show');
    tooltip.style.opacity = '0'; // hide tooltip
  }
});

// close btn logic
document.querySelector('.close-btn').addEventListener('click', () => {
  document.getElementById('ventureOverlay').classList.remove('show');
});

// esc key closes overlay
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('ventureOverlay').classList.remove('show');
  }
});






