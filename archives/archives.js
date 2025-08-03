// Array of overlay content, keyed by section ID
const overlayData = {
  movies: `<h3>✅ Watched</h3>
  <ul>
    <li>A Complete Unknown 🥈</li>
    <li>American Psycho</li>
    <li>Coach Carter</li>
    <li>Crazy, Stupid, Love</li>
    <li>Dead Poets Society</li>
    <li>Fight Club</li>
    <li>F1: The Movie</li>
    <li>The Dark Knight Series</li>
    <li>The Greatest Showman</li>
    <li>The Great Gatsby</li>
    <li>Good Will Hunting 🥉</li>
    <li>Her</li>
    <li>The Harry Potter Series</li>
    <li>The Hunger Games Series</li>
    <li>The Intern</li>
    <li>The Maze Runner Series</li>
    <li>Meet Joe Black</li>
    <li>Moneyball</li>
    <li>Mr. &amp; Mrs. Smith</li>
    <li>The Notebook</li>
    <li>Oppenheimer</li>
    <li>The Pursuit of Happyness</li>
    <li>The Truman Show</li>
    <li>Interstellar 🥇</li>
    <li>Iron Claw</li>
    <li>Inception</li>
    <li>Seven</li>
  </ul>

  <h3>🎯 Watch Next</h3>
  <ul>
    <li>A Beautiful Mind</li>
    <li>Eternal Sunshine of the Spotless Mind</li>
    <li>Forrest Gump</li>
    <li>Hacksaw Ridge</li>
    <li>Invictus</li>
    <li>Pride and Prejudice</li>
    <li>Rush</li>
    <li>Schindler's List</li>
    <li>Tenet</li>
    <li>The Great Debaters</li>
    <li>The Social Network</li>
    <li>Whiplash</li>
    <li>The Wolf of Wall Street</li>
    <li>Wonder</li>
  </ul>`,
  books: `<h3>✅ Books I've Read</h3>
  <ul>
    <li><em>Atomic Habits</em> — James Clear</li>
    <li><em>Confidence.</em> — Roxie Nafousi</li>
    <li><em>Dreams from My Father</em> — Barack Obama</li>
    <li><em>The Hunger Games Series</em> — Suzanne Collins</li>
    <li><em>Surrounded by Idiots</em> — Thomas Erikson</li>
    <li><em>The Subtle Art of Not Giving a F*ck</em> — Mark Manson</li>
    <li><em>To Kill a Mockingbird</em> — Harper Lee</li>
  </ul>

  <h3>⏳ In Progress</h3>
  <ul>
    <li><em>The Great Gatsby</em> — F. Scott Fitzgerald</li>
    <li><em>Life 3.0: Being Human in the Age of Artificial Intelligence</em> — Max Tegmark</li>
  </ul>

  <h3>🎯 Read Next</h3>
  <ul>
    <li><em>Chronicles: Volume One</em> — Bob Dylan</li>
    <li><em>Long Walk to Freedom</em> — Nelson Mandela</li>
    <li><em>The Art of Persuasion</em> — Bob Burg</li>
  </ul>`,
  music: `<h2>🎵 Top 10 Artists</h2>
  <ol>
    <li>Kendrick Lamar 📈</li> 
    <li>Bob Dylan</li>
    <li>J. Cole</li>
    <li>Kanye West 📉</li>
    <li>Nujabes📈</li>
    <li>Tom Misch 📈</li>
    <li>Mac DeMarco</li>
    <li>Eminem 📉</li>
    <li>Twenty One Pilots 📉</li>
    <li>Miles Davis</li>
  </ol>
  <h2>🎧 Top 10 Songs</h2>
  <ol>
    <li>Father Time — Kendrick Lamar (feat. Sampha)</li> 
    <li>u — Kendrick Lamar</li>
    <li>Too Deep for the Intro — J. Cole</li>
    <li>luv(sic) — Nujabes & Shing02 📈</li>
    <li>Where’d All the Time Go? — Dr. Dog</li>
    <li>Chamber of Reflection — Mac DeMarco</li>
    <li>Power Trip — J. Cole (feat. Miguel) 📉</li>
    <li>Beautiful Escape — Tom Misch (feat. Zak Abel)</li>
    <li>Lady Brown — Nujabes (feat. Cise Starr) 📈</li>
    <li>Tek It — Cafuné 📉</li>
  </ol>` 
  ,
  places: `<h2>🧭 Travel Destinations</h2>
  <ol>
    <li>England</li>
    <li>Scotland – Gretna</li>
    <li>France – Brittany</li>
    <li>Belgium – Brugge</li>
    <li>France – Paris, Grasse</li>
    <li>Netherlands – Amsterdam</li>
    <li>Italy – Alps, Florence</li>
    <li>Spain – Valencia, Malaga, Lanzarote, Fuerteventura</li>
    <li>Portugal – Algarve</li>
    <li>Poland – Kraków</li>
    <li>Greece – Corfu, Kefalonia</li>
    <li>Qatar – Doha</li>
    <li>UAE – Dubai</li>
    <li>USA – Florida</li>
    <li>Maldives – Malé, Atoll</li>
    <li>Thailand – Krabi</li>
  </ol>
  <h2>🌏 Dream Destinations</h2>
  <ol>
    <li>USA – New York, Chicago, New Orleans</li>
    <li>Singapore</li>
    <li>Japan – Tokyo, Osaka</li>
  </ol>`
  ,
  entries: `  <h2>📓 Journal Tracker</h2>

  <p>
    <strong>Jun 21-30:</strong> ⬜⬜⬜🟩🟩🟩🟥🟥🟥🟩<br>
    <strong>Jul 01-10:</strong> 🟥🟥🟩🟩🟩🟩🟩🟩🟩🟩<br>
    <strong>Jul 11-20:</strong> 🟩🟩🟩🟩🟥🟩🟩🟩🟩🟩<br>
    <strong>Jul 21-31:</strong> 🟥🟩🟥🟩🟩🟩🟥🟩🟩🟩🟥<br>
    <strong>Aug 01-10:</strong> 🟩⬜⬜⬜⬜⬜⬜⬜⬜⬜
  </p>

  <ul>
    <li><strong>Total entries:</strong> 29</li>
    <li><strong>Days missed:</strong> 10</li>
    <li><strong>Current streak:</strong> 1 day</li>
    <li><strong>Best streak:</strong> 12 days</li>
  </ul>`,
  piano: `<h3>✅ Songs I Know</h3>
  <ul>
    <li><em>Another Love</em> — Tom Odell</li>
    <li><em>Hymn for the Weekend</em> — Coldplay</li>
    <li><em>Miss Independent</em> — Ne-Yo</li>
    <li><em>Love Story</em> — Indila</li>
    <li><em>I Wonder</em> — Kanye West</li>
    <li><em>Congratulations</em> — Mac Miller</li>
    <li><em>Idea 10</em> — Gibran Alcocer</li>
    <li><em>When I Was Your Man</em> — Bruno Mars</li>
    <li><em>Je te laisserai de mots</em> — Patrick Watson</li>
    <li><em>This Love</em> — Maroon 5</li>
    <li><em>Wet Hands</em> — C418</li>
    <li><em>Sweden</em> — C418</li>
    <li><em>Prelude Twilight 0p.69</em> — D.G. Rahbee</li>
  </ul>

  <h3>🎼 Currently Learning</h3>
  <ul>
    <li><em>As It Was</em> — Harry Styles</li>
    <li><em>Mia and Sebastian's Theme</em> — Justin Hurwitz</li>
    <li><em>Rather Be</em> — Clean Bandit</li>
    <li><em>Misty</em> — Erroll Garner</li>
  </ul>

  <h3>📚 To Learn</h3>
  <ul>
    <li><em>Chamber of Reflection</em> — Mac DeMarco</li>
    <li><em>Clocks</em> — Coldplay</li>
    <li><em>Die with a Smile</em> — Bruno Mars and Lady Gaga</li>
    <li><em>Can't Help Falling in Love</em> — Elvis Presley</li>
  </ul>`,
};

document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('overlay');
  const overlayText = document.getElementById('overlay-text');
  const closeBtn = document.getElementById('overlay-close');


   // loop each section w overlay content
  Object.keys(overlayData).forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.style.cursor = 'pointer'; // so it feels clickable
      section.addEventListener('click', () => {
        overlayText.innerHTML = overlayData[sectionId];//inject section data
        overlay.classList.remove('hidden'); //rev overlay
      });
    }
  });

    // x button closes overlay
  closeBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
  });

    // click outside content closes overlay
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.add('hidden');
    }
  });

   // esc key closes overlay
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
      overlay.classList.add('hidden');
    }
  });
});
