// Grab the canvas element by ID and get its 2D rendering context
const canvas = document.getElementById('vaultCanvas');
const ctx = canvas.getContext('2d');

// Set the canvas dimensions to match the current window size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Array to hold all the dot objects that will animate on the canvas
const dots = [];
const dotCount = 500; // Total number of dots to generate
const maxRadius = canvas.width / 8; // Maximum radius (distance from center) dots can have

// Define an array of blue shades with varying opacity for the dots
const blueShades = [
  'rgba(55, 110, 255, 0.8)',
  'rgba(49, 100, 240, 0.75)',
  'rgba(45, 90, 220, 0.7)',
  'rgba(40, 80, 200, 0.65)',
  'rgba(35, 70, 180, 0.6)',
];

// Titles representing each venture/project, used for dot tooltips and linking data
const exampleTitles = ['01', '02', '03', '04', '05'];

// Detailed data for each venture/project keyed by their title code
const ventureDetailsData = {
  '01': {
    title: 'Talky - a platform for world conversation',
    description: `
    I think people could do with listening more. That’s not particularly profound — but it needs to be said.

The real problem, though, is that the loudest voices often aren’t the ones we should be listening to.

Back when I still used TikTok, I came across this guy who liked to go to U.S. colleges and start debates. He was everywhere — and he was really annoying. He had some pretty questionable views — the kind of views that I couldn’t help thinking were polarising on purpose, part of his desperate, never-ending journey for social media glory. But what really bothered me had nothing to do with what he was saying — it was how he was saying it.

During debates, he had mastered the art of shouting: spewing personal attacks at his competitors, jumping on them when they stuttered or spoke quietly — to the point where, somewhere along the way, the actual content of the discussion became meaningless.

I think debates should be about the pursuit of truth. You put View A and View B in an arena together, and the view with the most merit wins. However, in TikTok guy’s debates, the opposing view never actually made it to the field. It would trip and fall, flounder or get embarrassed, and so never actually got a chance to fight at all. There’s nothing constructive about those sorts of conversations — and that’s where Talky comes in.

Take biases, eloquence, and volume out of the equation. Give each view the opportunity to fly and be judged fairly. Let the world come to level-headed, well-informed conclusions. Separate the person from the perspective, so all that’s left is open-minded discussion — constructive, and united in the pursuit of truth.
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '02': {
    title: 'Busky - the resurgence of live music',
    description: `
      Personally, I love music — both playing and listening to it. It talks to the soul. It makes us realise things, and guides our emotions in a way that plain words can’t.

“Why do people go to concerts? Can’t they just listen to the songs on Spotify?” is like asking why you’d rather eat a freshly baked, locally sourced loaf of bread over a Sainsbury’s Warburtons. The music is fresher first-hand. It’s also shared. Whether it’s a packed stadium or a town square, a crowd is brought together by their mutual love for music, and they spend those two hours with their ears listening and their minds open.

I’m sure we’d all love front-row tickets to our favourite artist’s performance, but those opportunities are few and far between. More commonly for me, it’s buskers on the street who remind me how much I love music. They show me that a piano can be played a hundred different ways — and that music is the only language we all understand. The problem is: busking — and live performance as a whole — is dying.

Music is suffering at the hands of digitalisation. More and more street musicians are barred from making music profitable, while the new generation is dominated by godlike musical celebrities. Busky is the resurrection that local, performing musicians need. It’s the black cab’s Uber. Blockbuster’s Netflix.

Tools like dynamic song queues and live requests make the audience part of the performance. Easy tipping and social media features reward musicians for nothing but raw skill — helping musical talent rise organically. Busky means leaving the house and hearing music on every street corner. It makes busking viable, and gives live music the lifeline it deserves.
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '03': {
    title: '“Burn the boats” productivity app',
    description: `
      A while ago, I heard the saying “burn the boats,” but had no idea what it meant.

Imagine you want to go for a run, but you don’t really feel like it. You step outside — it’s raining — and for a second, you consider going back in. Now imagine your front door is guarded by crocodiles, and a polar bear, from nowhere, begins to chase you down the road. I bet you’d run then—probably a lot faster than you did yesterday. Halfway through, you might feel tired, but the prospect of being eaten alive gives you no option but to keep going. This is what “burn the boats” means: Burn your opportunity to back out, restrict your options to only moving forwards. It made me think — if a polar bear arrived to chase me down the road every morning, I’d probably do a lot of running.

Enter the “burn the boats” productivity app, where we leverage high stakes to produce real results. 

Since the threat of death probably isn’t a viable motivator, money is the next best thing. Linked to a wallet with a minimum balance, you set actionable, measurable goals that you have to commit to. Want to journal daily but keep skipping it? Well, enter a minimum of 100 non-gibberish words into the app’s verifier—or face the consequences. Fail, and a predetermined amount will be instantly deducted from your account and donated to a charity of your choosing. At least it’s for good cause, right?

A lot of people miss out on their dreams because there’s no one there to give them a push. They settle into the comfort of mediocrity, with no real incentive to take the next step. Let this app be that push. Let “do or die” work for you.
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '04': {
    title: 'The Urine Toilet Tester',
    description: `
      Urine is useful.

Just from GCSE Bio, I learned that pee reveals a lot: kidney and liver function, the presence of infections, diabetes, hormone levels. That’s on top of drug content and precise hydration levels.

Urine is essentially a snapshot of what’s going on inside the body — a performance review for our health, a weather report for our body’s current climate.

The problem? This useful data is hidden. Obscured. As far as I know, no one can glance into a toilet and report on liver function. So all this health-enhancing, potentially life-saving information gets flushed away — untranslated and unused.

If only there were a way to understand my pee. What would it tell me? Hey — is my liver doing okay? Let the urine toilet tester be your saviour. The guardian angel in your toilet. 
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  },
  '05': {
    title: 'Digital therapy as you’ve never seen it',
    description: `
      In a world where anxiety, depression, and substance use are at all-time highs, I think we’re overdue for an improvement in digital therapy.

From my own experience, I’ve found that unhappy people drift through life passively — lacking both a clear understanding of their problems and the tools to make that understanding accessible. Without a “growth guardian angel” on their shoulder, they often remain stuck in a subdued, dreamy state. They form half-hearted relationships, abandon their dreams, and never fully step into their potential.

That’s why I believe we need a framework for mental health — an app that holds people accountable, offers structure, and supports personal growth at scale.

In the journey toward positive mental health, the greatest obstacle is often the solitude. Confronting our personal “monsters under the bed” alone can feel overwhelming. But what if we had the support of an AI therapist — one with a perfect memory, a rapport with the user, and a 24 hour commitment to our long-term growth?

To help people live actively rather than passively, we could make their internal fight visible. Imagine a stickman deep in a ravine on Day 1 without nicotine. As the days pass, he climbs steadily. The world around him brightens. The walls shift from grey to vivid colour and greenery. Along the way, he meets other climbers, and they exchange words of encouragement. At checkpoints, he logs memories, feelings, insights. This is his personal climb — with Dr. AI as his guide.

How much better could the world be if we helped people to live constructively? If we encouraged them to rise rather than sit on a low ledge and cry? People need to be reminded of their ceiling — or rather that they don’t have one. All it takes is an app in your pocket that reminds you to look up.
    `,
    image1: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    image2: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
    pdfUrl: 'https://cdn.shopify.com/s/files/1/1075/6304/files/comingsoon.gif?v=1583863220',
  }
};

// Initialize dots with random properties: radius, angle, distance from center, color, and title
for (let i = 0; i < dotCount; i++) {
  const radius = Math.random() * 5 + 2; // Dot radius between 2 and 7
  const angle = Math.random() * Math.PI * 2; // Random angle in radians (0 to 2π)
  const distance = Math.random() * maxRadius; // Random distance from center (0 to maxRadius)
  const color = blueShades[Math.floor(Math.random() * blueShades.length)]; // Random blue shade from array
  const title = exampleTitles[i % exampleTitles.length]; // Assign title cycling through exampleTitles array

  // Push the new dot object into the dots array with initial position x,y = 0
  dots.push({ angle, distance, radius, color, title, x: 0, y: 0 });
}

let hoveredDotIndex = -1; // Tracks which dot the mouse is currently hovering over (-1 means none)

// Create a tooltip element that will follow the mouse to show dot titles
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
tooltip.style.pointerEvents = 'none'; // So tooltip doesn’t block mouse events
tooltip.style.opacity = '0'; // Initially invisible
tooltip.style.transition = 'opacity 0.3s ease, transform 0.2s ease';
tooltip.style.whiteSpace = 'nowrap'; // Prevent tooltip text wrapping
tooltip.style.zIndex = '10000'; // Ensure tooltip appears on top

// Add the tooltip div to the body
document.body.appendChild(tooltip);

// Listen for mouse move events over the canvas to detect hovering over dots
canvas.addEventListener('mousemove', e => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  hoveredDotIndex = -1; // Reset hovered dot

  // Loop through all dots to check if mouse is close enough to any dot
  for (let i = 0; i < dots.length; i++) {
    const dx = mouseX - dots[i].x;
    const dy = mouseY - dots[i].y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 15) { // If mouse is within 15 pixels radius of a dot
      hoveredDotIndex = i; // Set this dot as hovered
      break; // Stop checking further dots
    }
  }

  if (hoveredDotIndex !== -1) {
    // If hovering a dot, update and show tooltip near the dot
    tooltip.textContent = dots[hoveredDotIndex].title;
    tooltip.style.opacity = '1';

    let left = dots[hoveredDotIndex].x + 10;
    let top = dots[hoveredDotIndex].y - 30;

    // Prevent tooltip from going outside right edge of window
    if (left + tooltip.offsetWidth > window.innerWidth) {
      left = window.innerWidth - tooltip.offsetWidth - 10;
    }
    // Prevent tooltip from going off left edge
    if (left < 10) left = 10;

    // If tooltip would go above the viewport, show it below the dot instead
    if (top < 10) top = dots[hoveredDotIndex].y + 20;

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  } else {
    // Hide tooltip if not hovering any dot
    tooltip.style.opacity = '0';
  }
});

// The animation loop that updates dot positions and draws everything on canvas
function animate() {
  // Clear entire canvas before each frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Create a radial gradient background centered on canvas center fading outwards
  const gradient = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, 0,
    canvas.width / 2, canvas.height / 2, maxRadius
  );
  gradient.addColorStop(0, 'rgba(49, 114, 255, 0.2)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  // Fill canvas background with gradient
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw each dot
  dots.forEach((dot, i) => {
    dot.angle += 0.002; // Increment angle slightly for rotation animation

    // Calculate current x, y position based on center, angle and distance from center
    dot.x = canvas.width / 2 + Math.cos(dot.angle) * dot.distance;
    dot.y = canvas.height / 2 + Math.sin(dot.angle) * dot.distance;

    ctx.fillStyle = dot.color; // Set dot color
    ctx.shadowColor = dot.color; // Set shadow color same as dot

    if (i === hoveredDotIndex) {
      // If this dot is hovered, draw a glowing larger circle behind it
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius * 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Then draw the normal sized dot on top
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // For non-hovered dots, draw normally with a smaller shadow
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });

  // Request next animation frame recursively
  requestAnimationFrame(animate);
}

// Start the animation loop
animate();

// Listen for click events on the canvas to open overlay with project details
canvas.addEventListener('click', e => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  let clickedDotIndex = -1;

  // Check if click was on any dot (within 15 pixels)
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
    // If a dot was clicked, fetch corresponding venture data by title
    const key = dots[clickedDotIndex].title;
    const venture = ventureDetailsData[key];

    const overlay = document.getElementById('ventureOverlay');
    const details = document.getElementById('ventureDetails');

    if (venture) {
      // Populate overlay with venture details: title, description, images, and PDF button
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
          <button id="venturePdfBtn" type="button">View Project Details</button>
        </div>
      `;

      // Attach click handler to PDF button to open project PDF/details in a new tab
      const pdfBtn = document.getElementById('venturePdfBtn');
      if (pdfBtn && venture.pdfUrl) {
        pdfBtn.addEventListener('click', () => {
          window.open(venture.pdfUrl, '_blank', 'noopener');
        });
      }
    } else {
      // If venture data missing, show placeholder message
      details.innerHTML = '<p>Information coming soon...</p>';
    }

    // Show the overlay
    overlay.classList.add('show');
    // Hide the tooltip if it was visible
    tooltip.style.opacity = '0';
  }
});

// Close overlay when user clicks the close button
document.querySelector('.close-btn').addEventListener('click', () => {
  document.getElementById('ventureOverlay').classList.remove('show');
});

// Also close overlay when user presses Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('ventureOverlay').classList.remove('show');
  }
});
