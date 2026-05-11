/* =============================================
   TBGN — Sermons JS
   Filter, Search, Video Modal, Download
   ============================================= */

// === SERMON DATA ===
// Replace video URLs with real YouTube/Vimeo links or direct file URLs
const SERMONS = [
  {
    id: 1,
    title: "Walking in the Fullness of God's Promise",
    series: "Faith Series",
    date: "2025-05-04",
    duration: "45:12",
    excerpt: "Discover how to stand firm on every promise God has made and walk boldly in His covenant.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with real URL
    downloadUrl: "#", // Replace with real download link
    isNew: true,
    bg: "linear-gradient(135deg, #0d0d18, #1a1428)"
  },
  {
    id: 2,
    title: "The Unmerited Favour That Transforms Lives",
    series: "Grace Series",
    date: "2025-04-27",
    duration: "52:40",
    excerpt: "Grace is not just undeserved — it is the very power of God working through our weakness.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #0d1820, #102030)"
  },
  {
    id: 3,
    title: "How to Pray with Power and Authority",
    series: "Prayer Series",
    date: "2025-04-20",
    duration: "38:55",
    excerpt: "Prayer is not a religious ritual — it is a believer's direct access to the throne of God.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #180d10, #2a1520)"
  },
  {
    id: 4,
    title: "The Armour of God: Standing Firm",
    series: "Warfare Series",
    date: "2025-04-13",
    duration: "49:18",
    excerpt: "Understanding each piece of spiritual armour and how to put it on daily for victory.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #0f1a10, #1a2c10)"
  },
  {
    id: 5,
    title: "Healing is Your Covenant Right",
    series: "Healing Series",
    date: "2025-04-06",
    duration: "41:30",
    excerpt: "By His stripes we are healed — a thorough study of divine healing in the New Covenant.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #1a1010, #2a1515)"
  },
  {
    id: 6,
    title: "Renewing Your Mind: The Key to Transformation",
    series: "Faith Series",
    date: "2025-03-30",
    duration: "44:05",
    excerpt: "Romans 12:2 — transformation begins not in circumstances but in the renewal of the mind.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #10101a, #1a1a30)"
  },
  {
    id: 7,
    title: "The Blood Covenant and Your Redemption",
    series: "Grace Series",
    date: "2025-03-23",
    duration: "57:22",
    excerpt: "A deep dive into the redemptive work of Christ and what the blood covenant means for you today.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #1a0d0d, #2a1010)"
  },
  {
    id: 8,
    title: "Boldness in the Holy Ghost",
    series: "Prayer Series",
    date: "2025-03-16",
    duration: "36:48",
    excerpt: "The early church prayed for boldness — and heaven shook. What does that mean for us?",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #0d1018, #1a1828)"
  },
  {
    id: 9,
    title: "Financial Wisdom for the Believer",
    series: "Kingdom Living",
    date: "2025-03-09",
    duration: "43:10",
    excerpt: "God's Word has much to say about stewardship, giving, and prospering with integrity.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #101810, #1a2820)"
  },
  {
    id: 10,
    title: "Marriage: A Divine Institution",
    series: "Kingdom Living",
    date: "2025-03-02",
    duration: "55:00",
    excerpt: "Exploring the biblical foundation of marriage and how to build a God-honouring home.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    downloadUrl: "#",
    isNew: false,
    bg: "linear-gradient(135deg, #180d18, #281428)"
  }
];

// Get unique series
const ALL_SERIES = ['All', ...new Set(SERMONS.map(s => s.series))];

// === STATE ===
let activeFilter = 'All';
let searchQuery = '';

// === DOM REFS ===
const grid = document.getElementById('sermonsGrid');
const emptyState = document.getElementById('sermonsEmpty');
const countEl = document.getElementById('sermonsCount');
const searchInput = document.getElementById('sermonSearch');
const tagsContainer = document.getElementById('filterTags');
const modal = document.getElementById('videoModal');
const modalTitle = document.getElementById('modalTitle');
const modalSeries = document.getElementById('modalSeries');
const modalPlayer = document.getElementById('modalPlayer');
const modalDownload = document.getElementById('modalDownload');

// === BUILD FILTER TAGS ===
function buildTags() {
  tagsContainer.innerHTML = '';
  ALL_SERIES.forEach(series => {
    const btn = document.createElement('button');
    btn.className = `filter-tag${series === activeFilter ? ' active' : ''}`;
    btn.textContent = series;
    btn.addEventListener('click', () => {
      activeFilter = series;
      buildTags();
      renderSermons();
    });
    tagsContainer.appendChild(btn);
  });
}

// === RENDER SERMONS ===
function renderSermons() {
  const filtered = SERMONS.filter(s => {
    const matchSeries = activeFilter === 'All' || s.series === activeFilter;
    const matchSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        s.series.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        s.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSeries && matchSearch;
  });

  countEl.textContent = `${filtered.length} sermon${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.add('show');
    return;
  }

  emptyState.classList.remove('show');

  grid.innerHTML = filtered.map(sermon => `
    <div class="card sermon-card fade-in" data-id="${sermon.id}">
      <div class="sermon-card__thumb">
        <div class="sermon-card__thumb-placeholder" style="background:${sermon.bg};">🎙️</div>
        <div class="sermon-card__overlay">
          <button class="sermon-card__play-btn" onclick="openModal(${sermon.id})">
            <svg viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg>
          </button>
        </div>
        <div class="sermon-card__duration">${sermon.duration}</div>
        ${sermon.isNew ? '<div class="sermon-card__new"><span class="badge badge-gold">New</span></div>' : ''}
      </div>
      <div class="sermon-card__body">
        <div class="sermon-card__series">${sermon.series}</div>
        <div class="sermon-card__title">${sermon.title}</div>
        <div class="sermon-card__excerpt">${sermon.excerpt}</div>
        <div class="sermon-card__meta">
          <span>${formatDate(sermon.date)}</span>
          <span class="sermon-card__dot"></span>
          <span>${sermon.duration}</span>
        </div>
      </div>
      <div class="sermon-card__actions">
        <button class="sermon-card__watch" onclick="openModal(${sermon.id})">
          ▶ Watch Now
        </button>
        <a class="sermon-card__download" href="${sermon.downloadUrl}" download title="Download sermon">
          ⬇ Download
        </a>
      </div>
    </div>
  `).join('');

  // Re-trigger fade-in observer for new cards
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    fadeObserver.observe(el);
  });
}

// === FADE IN OBSERVER ===
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

// === VIDEO MODAL ===
function openModal(id) {
  const sermon = SERMONS.find(s => s.id === id);
  if (!sermon) return;

  modalTitle.textContent = sermon.title;
  modalSeries.textContent = sermon.series + ' · ' + formatDate(sermon.date);
  modalDownload.href = sermon.downloadUrl;

  // Embed video
  modalPlayer.innerHTML = `
    <iframe
      src="${sermon.videoUrl}?autoplay=1&rel=0"
      allow="autoplay; fullscreen"
      allowfullscreen
    ></iframe>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modalPlayer.innerHTML = ''; // Stop video
  document.body.style.overflow = '';
}

// Close on backdrop click
document.querySelector('.video-modal__backdrop')?.addEventListener('click', closeModal);

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// === SEARCH ===
searchInput?.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderSermons();
});

// === DATE FORMAT ===
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

// === INIT ===
buildTags();
renderSermons();
