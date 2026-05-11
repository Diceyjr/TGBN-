/* =============================================
   TBGN — Bookstore JS
   Books data, filtering, Paystack only
   ============================================= */

// =============================================
// CONFIGURATION — Replace with your real key
// =============================================
const PAYMENT_CONFIG = {
  paystack: {
    publicKey: 'pk_test_YOUR_PAYSTACK_PUBLIC_KEY', // Replace with your Paystack public key
  },
  // Your backend endpoint to verify payment & generate download link
  verifyEndpoint: 'https://your-backend.onrender.com/api/verify-payment',
};

// =============================================
// BOOKS DATA — Add your real books here
// =============================================
const BOOKS = [
  {
    id: 'book-001',
    title: "The Power of the Believer's Prayer",
    author: 'Pastor [Name]',
    category: 'Prayer',
    description: "This book unlocks the mystery of prayer as a believer's greatest weapon. Discover how to pray with confidence, boldness, and results — not as a religious duty but as a son communing with his Father.",
    pages: 184,
    format: 'PDF & ePub',
    year: 2024,
    priceNGN: 2500,
    priceUSD: 5,
    downloadUrl: '#', // Replaced by backend after payment
    bg: 'linear-gradient(135deg, #0d1020, #1a1840)',
    color: '#7B8FD4',
  },
  {
    id: 'book-002',
    title: 'Walking in Divine Favour',
    author: 'Pastor [Name]',
    category: 'Faith',
    description: "Favour is not luck — it is God's intentional blessing upon your life. This book reveals the principles that activate divine favour and how to walk in it every single day.",
    pages: 210,
    format: 'PDF & ePub',
    year: 2024,
    priceNGN: 3000,
    priceUSD: 6,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #1a1000, #2a1e00)',
    color: '#C9A84C',
  },
  {
    id: 'book-003',
    title: 'Understanding the Holy Spirit',
    author: 'Pastor [Name]',
    category: 'Theology',
    description: "The Holy Spirit is not a force — He is a Person. This comprehensive study will deepen your relationship with the third person of the Godhead and show you how to flow in His gifts.",
    pages: 256,
    format: 'PDF & ePub',
    year: 2023,
    priceNGN: 2000,
    priceUSD: 4,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #001020, #001830)',
    color: '#4DA8C9',
  },
  {
    id: 'book-004',
    title: 'Faith That Moves Mountains',
    author: 'Pastor [Name]',
    category: 'Faith',
    description: "Faith is the currency of the Kingdom. Learn what biblical faith truly is, how to develop it, and how to apply it to every impossible situation in your life.",
    pages: 196,
    format: 'PDF & ePub',
    year: 2023,
    priceNGN: 2800,
    priceUSD: 5.5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #100010, #1e001e)',
    color: '#C97BD4',
  },
  {
    id: 'book-005',
    title: 'Healing: Your Covenant Right',
    author: 'Pastor [Name]',
    category: 'Healing',
    description: "By His stripes you were healed — past tense. This book presents a thorough biblical case for divine healing as a covenant right of every born-again believer.",
    pages: 172,
    format: 'PDF & ePub',
    year: 2023,
    priceNGN: 2200,
    priceUSD: 4.5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #100000, #200a0a)',
    color: '#D47B7B',
  },
  {
    id: 'book-006',
    title: 'The Armour of God',
    author: 'Pastor [Name]',
    category: 'Spiritual Warfare',
    description: "Ephesians 6 is not just a passage — it is a battle manual. This book gives you a soldier's understanding of every piece of spiritual armour and how to stand firm in the evil day.",
    pages: 228,
    format: 'PDF & ePub',
    year: 2022,
    priceNGN: 3000,
    priceUSD: 6,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #001008, #001a10)',
    color: '#4DC98F',
  },
  {
    id: 'book-007',
    title: 'Renewing Your Mind',
    author: 'Pastor [Name]',
    category: 'Christian Living',
    description: "Transformation begins in the mind. Romans 12:2 is the foundation of this practical guide to breaking old thought patterns and building a mind aligned with God's Word.",
    pages: 160,
    format: 'PDF & ePub',
    year: 2022,
    priceNGN: 2000,
    priceUSD: 4,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #0a1020, #101828)',
    color: '#7BD4C9',
  },
  {
    id: 'book-008',
    title: 'Kingdom Finances',
    author: 'Pastor [Name]',
    category: 'Christian Living',
    description: "God wants you to prosper — spirit, soul, and body. This balanced, Scripture-based book unpacks biblical principles of stewardship, giving, and financial freedom.",
    pages: 188,
    format: 'PDF & ePub',
    year: 2022,
    priceNGN: 2500,
    priceUSD: 5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #081008, #101a10)',
    color: '#8DC97B',
  },
  {
    id: 'book-009',
    title: 'Marriage: A Divine Covenant',
    author: 'Pastor [Name]',
    category: 'Family',
    description: "Marriage is not a social contract — it is a divine covenant. This book equips couples with biblical tools to build a God-honouring, joy-filled, and lasting marriage.",
    pages: 240,
    format: 'PDF & ePub',
    year: 2021,
    priceNGN: 3500,
    priceUSD: 7,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #18080a, #280d10)',
    color: '#D47BA8',
  },
  {
    id: 'book-010',
    title: "God's Word for Every Season",
    author: 'Pastor [Name]',
    category: 'Devotional',
    description: "A 90-day devotional designed to anchor your heart in Scripture through every season of life — joy, grief, waiting, breakthrough, and everything in between.",
    pages: 300,
    format: 'PDF & ePub',
    year: 2021,
    priceNGN: 4000,
    priceUSD: 8,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #100a00, #1e1200)',
    color: '#D4A84C',
  },
  {
    id: 'book-011',
    title: 'The Blood Covenant',
    author: 'Pastor [Name]',
    category: 'Theology',
    description: "Understanding the blood covenant is understanding the heart of the Gospel. This deep theological study will revolutionise how you see redemption, grace, and your standing before God.",
    pages: 268,
    format: 'PDF & ePub',
    year: 2020,
    priceNGN: 2800,
    priceUSD: 5.5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #18000a, #280012)',
    color: '#D44C7B',
  },
  {
    id: 'book-012',
    title: 'Raising Godly Children',
    author: 'Pastor [Name]',
    category: 'Family',
    description: "Parenting is a holy calling. Packed with practical wisdom and biblical truth, this book guides parents in raising children who love God and impact their generation.",
    pages: 216,
    format: 'PDF & ePub',
    year: 2020,
    priceNGN: 3000,
    priceUSD: 6,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #080818, #100a28)',
    color: '#8B7BD4',
  },
  {
    id: 'book-013',
    title: 'Fasting and Prayer',
    author: 'Pastor [Name]',
    category: 'Prayer',
    description: "Fasting is not starvation — it is a spiritual discipline that shifts the atmosphere. Learn the biblical basis, types, and transforming power of fasting combined with prayer.",
    pages: 152,
    format: 'PDF & ePub',
    year: 2019,
    priceNGN: 1800,
    priceUSD: 3.5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #001018, #001820)',
    color: '#4CBCD4',
  },
  {
    id: 'book-014',
    title: "Who You Are in Christ",
    author: 'Pastor [Name]',
    category: 'Identity',
    description: "Your identity determines your reality. This foundational book walks you through what the Bible says about who you are in Christ — righteous, redeemed, loved, and chosen.",
    pages: 178,
    format: 'PDF & ePub',
    year: 2019,
    priceNGN: 2200,
    priceUSD: 4.5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #0a1000, #141a00)',
    color: '#A8C94C',
  },
  {
    id: 'book-015',
    title: 'Prophetic Dimensions',
    author: 'Pastor [Name]',
    category: 'Theology',
    description: "God still speaks today. This book explores the prophetic gift, how to hear God's voice accurately, and how to operate in prophetic ministry with wisdom and accountability.",
    pages: 236,
    format: 'PDF & ePub',
    year: 2018,
    priceNGN: 3200,
    priceUSD: 6.5,
    downloadUrl: '#',
    bg: 'linear-gradient(135deg, #100018, #180028)',
    color: '#A84CD4',
  },
];

// Get unique categories
const ALL_CATEGORIES = ['All', ...new Set(BOOKS.map(b => b.category))];

// =============================================
// STATE
// =============================================
let activeCategory = 'All';
let searchQuery = '';
let selectedBook = null;

// =============================================
// FORMAT PRICE
// =============================================
function formatPrice(book) {
  return `$${book.priceUSD.toFixed(2)}`;
}

// =============================================
// BOOKSTORE PAGE — RENDER
// =============================================
function buildCategoryTags() {
  const container = document.getElementById('categoryTags');
  if (!container) return;

  container.innerHTML = ALL_CATEGORIES.map(cat => `
    <button class="filter-tag${cat === activeCategory ? ' active' : ''}"
      onclick="setCategory('${cat}')">${cat}</button>
  `).join('');
}

function setCategory(cat) {
  activeCategory = cat;
  buildCategoryTags();
  renderBooks();
}

function renderBooks() {
  const grid = document.getElementById('booksGrid');
  const empty = document.getElementById('booksEmpty');
  const count = document.getElementById('booksCount');
  if (!grid) return;

  const filtered = BOOKS.filter(b => {
    const matchCat = activeCategory === 'All' || b.category === activeCategory;
    const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        b.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        b.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (count) count.textContent = `${filtered.length} book${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty?.classList.add('show');
    return;
  }
  empty?.classList.remove('show');

  grid.innerHTML = filtered.map(book => `
    <div class="card book-card fade-in" onclick="goToBook('${book.id}')">
      <div class="book-card__cover">
        <div class="book-card__cover-placeholder" style="background:${book.bg};">
          <div class="book-icon">📖</div>
          <div class="book-name">${book.title}</div>
        </div>
        <div class="book-card__cover-overlay">
          <div class="book-card__view-btn">View Book</div>
        </div>
      </div>
      <div class="book-card__body">
        <div class="book-card__category">${book.category}</div>
        <div class="book-card__title">${book.title}</div>
        <div class="book-card__author">${book.author}</div>
        <div class="book-card__footer">
          <div class="book-card__price">${formatPrice(book)}</div>
          <a class="book-card__buy" href="book-detail.html?id=${book.id}" onclick="event.stopPropagation()">Buy →</a>
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe fade-ins
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => fadeObserver.observe(el));
}

function goToBook(id) {
  window.location.href = `book-detail.html?id=${id}`;
}

// Fade observer
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); fadeObserver.unobserve(e.target); }
  });
}, { threshold: 0.08 });

// =============================================
// BOOK DETAIL PAGE
// =============================================
function initBookDetail() {
  const id = new URLSearchParams(window.location.search).get('id');
  const book = BOOKS.find(b => b.id === id);

  if (!book) {
    document.getElementById('bookDetailContent').innerHTML = `
      <div style="text-align:center;padding:80px 0;">
        <div style="font-size:48px;margin-bottom:16px;">📚</div>
        <div style="font-family:var(--font-serif);font-size:22px;color:var(--text-muted);margin-bottom:16px;">Book not found</div>
        <a href="bookstore.html" class="btn btn-outline">← Back to Bookstore</a>
      </div>
    `;
    return;
  }

  selectedBook = book;
  document.title = `${book.title} — TBGN`;

  const content = document.getElementById('bookDetailContent');
  content.innerHTML = `
    <div class="book-detail__grid">
      <!-- Cover -->
      <div class="book-detail__cover fade-in">
        <div class="book-detail__cover-img">
          <div class="book-detail__cover-placeholder" style="background:${book.bg};">
            <div class="icon">📖</div>
            <div class="title">${book.title}</div>
          </div>
        </div>
        <div class="book-detail__share">
          <button class="book-detail__share-btn" onclick="shareBook()">Share 🔗</button>
          <button class="book-detail__share-btn" onclick="copyLink()">Copy Link</button>
        </div>
      </div>

      <!-- Info -->
      <div class="book-detail__info fade-in">
        <div class="book-detail__category">${book.category}</div>
        <h1 class="book-detail__title">${book.title}</h1>
        <div class="book-detail__author">by ${book.author}</div>

        <div class="book-detail__meta-row">
          <div class="book-detail__meta-item">
            <div class="book-detail__meta-label">Pages</div>
            <div class="book-detail__meta-value">${book.pages}</div>
          </div>
          <div class="book-detail__meta-item">
            <div class="book-detail__meta-label">Format</div>
            <div class="book-detail__meta-value">${book.format}</div>
          </div>
          <div class="book-detail__meta-item">
            <div class="book-detail__meta-label">Year</div>
            <div class="book-detail__meta-value">${book.year}</div>
          </div>
          <div class="book-detail__meta-item">
            <div class="book-detail__meta-label">Language</div>
            <div class="book-detail__meta-value">English</div>
          </div>
        </div>

        <p class="book-detail__description">${book.description}</p>

        <!-- Purchase box -->
        <div class="purchase-box">
          <div class="purchase-box__price-row">
            <div>
              <div class="purchase-box__price">${formatPrice(book)}</div>
              <div class="purchase-box__price-sub">One-time purchase · Instant download</div>
            </div>
            <div class="purchase-box__format">
              <div class="purchase-box__format-label">Format</div>
              <div class="purchase-box__format-value">📄 PDF + ePub</div>
            </div>
          </div>

          <button class="purchase-box__buy-btn" onclick="openPaymentModal()">
            🔒 Buy & Download — ${formatPrice(book)}
          </button>

          <div class="purchase-box__security">
            🔐 Secure payment · SSL encrypted
          </div>

          <div class="purchase-box__divider"></div>

          <div class="purchase-box__includes">
            <div class="purchase-box__include-item">Instant download after payment</div>
            <div class="purchase-box__include-item">PDF + ePub formats included</div>
            <div class="purchase-box__include-item">Download link sent to your email</div>
            <div class="purchase-box__include-item">Read on any device</div>
          </div>
        </div>

        <a href="bookstore.html" style="font-size:13px;color:var(--text-dim);">← Back to Bookstore</a>
      </div>
    </div>
  `;

  // Re-observe new fade-ins
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => fadeObserver.observe(el));
}

function setCurrency(currency) {
  activeCurrency = currency;
  document.getElementById('btnNGN')?.classList.toggle('active', currency === 'NGN');
  document.getElementById('btnUSD')?.classList.toggle('active', currency === 'USD');
  const price = formatPrice(selectedBook, currency);
  const priceEl = document.getElementById('detailPrice');
  const btnEl   = document.getElementById('buyBtnPrice');
  if (priceEl) priceEl.textContent = price;
  if (btnEl)   btnEl.textContent   = price;
}

function shareBook() {
  if (navigator.share) {
    navigator.share({ title: selectedBook.title, url: window.location.href });
  } else {
    copyLink();
  }
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    TBGN.toast('Link copied to clipboard!');
  });
}

// =============================================
// PAYMENT MODAL
// =============================================
function openPaymentModal() {
  const modal = document.getElementById('paymentModal');
  if (!modal || !selectedBook) return;

  // Populate modal book info
  document.getElementById('modalBookTitle').textContent = selectedBook.title;
  document.getElementById('modalBookPrice').textContent = formatPrice(selectedBook);
  document.getElementById('modalPayPrice').textContent  = formatPrice(selectedBook);

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePaymentModal() {
  document.getElementById('paymentModal')?.classList.remove('open');
  document.body.style.overflow = '';
}

function setPaymentMethod(method) {
  activePaymentMethod = method;
  document.querySelectorAll('.payment-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.method === method);
  });
}

// =============================================
// PROCESS PAYMENT
// =============================================
async function processPayment() {
  const email = document.getElementById('payerEmail')?.value?.trim();
  const name  = document.getElementById('payerName')?.value?.trim();

  if (!email || !name) {
    TBGN.toast('Please enter your name and email.', 'error');
    return;
  }
  if (!isValidEmail(email)) {
    TBGN.toast('Please enter a valid email address.', 'error');
    return;
  }

  const payBtn = document.getElementById('payNowBtn');
  payBtn.disabled = true;
  payBtn.textContent = 'Opening payment...';

  initPaystack(email, name);
}

// --- PAYSTACK ---
function initPaystack(email, name) {
  const amountCents = Math.round(selectedBook.priceUSD * 100); // Paystack uses cents for USD

  const handler = PaystackPop.setup({
    key: PAYMENT_CONFIG.paystack.publicKey,
    email: email,
    amount: amountCents,
    currency: 'USD',
    ref: `TBGN-${selectedBook.id}-${Date.now()}`,
    metadata: {
      custom_fields: [
        { display_name: 'Customer Name', variable_name: 'name', value: name },
        { display_name: 'Book ID',       variable_name: 'book_id', value: selectedBook.id },
        { display_name: 'Book Title',    variable_name: 'book_title', value: selectedBook.title },
      ]
    },
    callback: function(response) {
      onPaymentSuccess(response.reference, email, name);
    },
    onClose: function() {
      resetPayBtn();
    }
  });

  handler.openIframe();
}

// --- ON SUCCESS ---
async function onPaymentSuccess(reference, email, name) {
  try {
    // Verify with your backend & get signed download URL
    const res = await fetch(PAYMENT_CONFIG.verifyEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference,
        bookId: selectedBook.id,
        email,
        name,
      }),
    });

    const data = await res.json();

    if (data.success && data.downloadUrl) {
      // Redirect to success page with download link
      const params = new URLSearchParams({
        book: selectedBook.id,
        title: selectedBook.title,
        url: encodeURIComponent(data.downloadUrl),
        email,
      });
      window.location.href = `download-success.html?${params.toString()}`;
    } else {
      // Fallback: email was sent
      TBGN.toast('Payment successful! Check your email for the download link.', 'success');
      closePaymentModal();
    }
  } catch (err) {
    // Even if verification fails, payment was made — reassure user
    TBGN.toast('Payment received! A download link will be sent to your email.', 'success');
    closePaymentModal();
    resetPayBtn();
  }
}

function resetPayBtn() {
  const btn = document.getElementById('payNowBtn');
  if (btn) {
    btn.disabled = false;
    btn.textContent = `Pay Now`;
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// =============================================
// INIT — runs on both pages
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname;

  if (page.includes('bookstore')) {
    // Bookstore listing page
    buildCategoryTags();
    renderBooks();

    document.getElementById('bookSearch')?.addEventListener('input', e => {
      searchQuery = e.target.value.trim();
      renderBooks();
    });
  }

  if (page.includes('book-detail')) {
    initBookDetail();
  }

  // Payment modal close on backdrop
  document.querySelector('.payment-modal__backdrop')?.addEventListener('click', closePaymentModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePaymentModal(); });
});
