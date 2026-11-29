// Add as many photos and videos as you like in this list (50+ is fine).
// Put the files inside the assets folder. Use type: "photo" or type: "video".
// For videos, MP4 and WEBM are recommended. Example entries are included below.
const memories = [
  {
    type: "photo",
    src: "assets/space-cat.png",
    caption: "HELLO BABY! pusa from space, ganon ka kalupet",
    note: "intergalactic greetings"
  },
  {
    type: "photo",
    src: "assets/sunset-dog.png",
    caption: "A special delivery: flowers for Rori. Please accept this very serious bouquet.",
    note: "from jemjem"
  }
  // ADD MORE ITEMS BELOW. Remember to put a comma after the previous item.
  // {
  //   type: "photo",
  //   src: "assets/our-photo-03.jpg",
  //   caption: "A certified classic",
  //   note: "memory unlocked"
  // },
  // {
  //   type: "video",
  //   src: "assets/funny-clip.mp4",
  //   caption: "The incident. No further questions.",
  //   note: "press play"
  // }
];

const mediaGrid = document.getElementById("mediaGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const galleryCount = document.getElementById("galleryCount");
let currentFilter = "all";

function renderGallery() {
  const photos = memories.filter(item => item.type === "photo").length;
  const videos = memories.filter(item => item.type === "video").length;
  document.getElementById("allCount").textContent = memories.length;
  document.getElementById("photoCount").textContent = photos;
  document.getElementById("videoCount").textContent = videos;

  const visibleItems = memories.filter(item =>
    currentFilter === "all" || item.type === currentFilter
  );
  galleryCount.textContent = `Showing ${visibleItems.length} of ${memories.length} memories`;
  mediaGrid.innerHTML = "";

  if (visibleItems.length === 0) {
    mediaGrid.innerHTML = '<p class="gallery-tip">Nothing here yet. Add a few memories in script.js!</p>';
    return;
  }

  visibleItems.forEach((item, index) => {
    const card = document.createElement("figure");
    card.className = "media-card";
    const frame = document.createElement("div");
    frame.className = "media-frame";

    const badge = document.createElement("span");
    badge.className = "media-badge";
    badge.textContent = item.type === "video" ? "▶ VIDEO" : "PHOTO";
    frame.appendChild(badge);

    const media = document.createElement(item.type === "video" ? "video" : "img");
    media.src = item.src;
    if (item.type === "video") {
      media.controls = true;
      media.preload = "metadata";
      media.playsInline = true;
    } else {
      media.alt = item.caption || `Scrapbook memory ${index + 1}`;
      media.loading = "lazy";
      media.onerror = () => {
        frame.innerHTML = `<div class="media-placeholder"><strong>Photo not found</strong><span>${item.src}</span><small>Check the filename in script.js</small></div>`;
      };
    }
    frame.appendChild(media);

    const caption = document.createElement("figcaption");
    const title = document.createElement("span");
    title.textContent = item.caption || `Memory ${index + 1}`;
    const note = document.createElement("span");
    note.textContent = item.note || "♡";
    caption.append(title, note);
    card.append(frame, caption);
    mediaGrid.appendChild(card);
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    renderGallery();
  });
});

const openLetterButton = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const fullLetter = document.getElementById("fullLetter");
const surpriseButton = document.getElementById("surpriseButton");
const secretMessage = document.getElementById("secretMessage");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");
const heartLayer = document.getElementById("heartLayer");

function openEnvelope() {
  envelope.classList.add("open");
  fullLetter.hidden = false;
  fullLetter.scrollIntoView({ behavior: "smooth", block: "center" });
  makeHearts(8);
}
openLetterButton.addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(openEnvelope, 450);
});
envelope.addEventListener("click", openEnvelope);

surpriseButton.addEventListener("click", () => {
  const reveal = secretMessage.hidden;
  secretMessage.hidden = !reveal;
  surpriseButton.innerHTML = reveal ? 'You found it <span>♡</span>' : 'Reveal classified message <span>＋</span>';
  if (reveal) makeHearts(14);
});

musicButton.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicLabel.textContent = "Pause song";
      musicButton.setAttribute("aria-pressed", "true");
    } catch (error) {
      musicLabel.textContent = "Add assets/our-song.mp3";
    }
  } else {
    backgroundMusic.pause();
    musicLabel.textContent = "Play song";
    musicButton.setAttribute("aria-pressed", "false");
  }
});

function makeHearts(amount) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.top = `${55 + Math.random() * 20}%`;
    heart.style.fontSize = `${12 + Math.random() * 16}px`;
    heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 150}px`);
    heartLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1900);
  }
}
document.addEventListener("click", event => {
  if (event.target.closest("button")) return;
  if (Math.random() > 0.72) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = "♡";
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 60}px`);
    heartLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1900);
  }
});

renderGallery();
