const canvas = document.getElementById('swirlCanvas');
const ctx = canvas.getContext('2d');

canvas.width = canvas.offsetWidth; // match canvas to container width
canvas.height = canvas.offsetHeight; // match canvas to container height

const dots = []; // will hold all dot objects
const dotCount = 240; // total dots in swirl
const maxRadius = canvas.width / 2.5; // how far out dots can spread

const blueShades = [ // blue variants for soft depth effect
  'rgba(55, 110, 255, 0.8)',
  'rgba(49, 100, 240, 0.75)',
  'rgba(45, 90, 220, 0.7)',
  'rgba(40, 80, 200, 0.65)',
  'rgba(35, 70, 180, 0.6)',
];

// init dots w/ random angle, dist, radius, and shade
for (let i = 0; i < dotCount; i++) {
  const radius = Math.random() * 3 + 1; // 1–4 px size
  const angle = Math.random() * Math.PI * 2; // any rotation
  const distance = Math.random() * maxRadius; // 0 to max spread
  const color = blueShades[Math.floor(Math.random() * blueShades.length)];

  dots.push({ angle, distance, radius, color, x: 0, y: 0 });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // wipe canvas

  const cx = canvas.width / 2; // canvas center x
  const cy = canvas.height / 2; // canvas center y

  dots.forEach(dot => {
    dot.angle += 0.002; // slow rotation over time

    // convert polar coords → cartesian for pos
    dot.x = cx + Math.cos(dot.angle) * dot.distance;
    dot.y = cy + Math.sin(dot.angle) * dot.distance;

    ctx.fillStyle = dot.color;
    ctx.shadowColor = dot.color;
    ctx.shadowBlur = 6;

    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2); // draw circle
    ctx.fill();

    ctx.shadowBlur = 0; // reset shadow so it doesn't stack
  });

  requestAnimationFrame(animate); // loop
}

animate(); // start animation
