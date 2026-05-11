/* =============================================
   TBGN — Live Page JS
   Status, Countdown, Zoom helpers
   ============================================= */

// =============================================
// CONFIGURATION — Edit these values
// =============================================
const LIVE_CONFIG = {
  // Set to true manually when service is live,
  // OR connect to a backend endpoint to check dynamically
  isLive: false,

  // Zoom meeting details — replace with real values
  zoom: {
    meetingId: '123 456 7890',
    passcode: 'TBGN2025',
    joinUrl: 'https://zoom.us/j/1234567890?pwd=YOUR_PASSWORD_HERE',
    // For Zoom Web SDK embed (advanced) — leave blank if using join link only
    sdkKey: '',
    meetingNumber: '1234567890',
  },

  // Weekly service schedule
  // Days: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  services: [
    { day: 0, name: 'Sunday Worship Service', time: '9:00 AM', hour: 9, minute: 0 },
    { day: 3, name: 'Midweek Bible Study',    time: '6:00 PM', hour: 18, minute: 0 },
  ],
};

// =============================================
// LIVE STATUS
// =============================================
function initLiveStatus() {
  const statusEl = document.getElementById('liveStatus');
  const streamArea = document.getElementById('streamArea');

  if (LIVE_CONFIG.isLive) {
    // Show live UI
    statusEl?.classList.remove('is-offline');
    statusEl?.classList.add('is-live');
    if (statusEl) {
      statusEl.querySelector('.live-status__dot').style.display = 'block';
      statusEl.querySelector('.live-status__text').textContent = 'We\'re Live Now';
    }

    streamArea.innerHTML = `
      <div class="stream-live-panel">
        <div class="stream-live-panel__header">
          <div class="stream-live-panel__badge">
            <div class="stream-live-panel__badge-dot"></div>
            <div class="stream-live-panel__badge-text">Live</div>
          </div>
          <div class="stream-live-panel__title">Sunday Worship Service</div>
          <div class="stream-live-panel__viewers">● Streaming now</div>
        </div>

        <div class="zoom-embed-wrapper">
          <!-- Zoom embed via iframe (Web Client) -->
          <iframe
            src="https://zoom.us/wc/join/${LIVE_CONFIG.zoom.meetingNumber}?prefer=1&un=Guest"
            allow="microphone; camera; fullscreen; display-capture"
            allowfullscreen
          ></iframe>
        </div>

        <div class="stream-panel__footer">
          <a href="${LIVE_CONFIG.zoom.joinUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size:13px;padding:10px 22px;">
            Open in Zoom App
          </a>
          <span style="font-size:13px;color:var(--text-dim);">For the best experience, join via the Zoom app.</span>
        </div>
      </div>
    `;
  } else {
    // Offline UI
    streamArea.innerHTML = `
      <div class="stream-offline-panel">
        <div class="stream-offline">
          <div class="stream-offline__cross">✝</div>
          <div class="stream-offline__text">
            <div class="stream-offline__title">No Live Service Right Now</div>
            <div class="stream-offline__subtitle">"Blessed are those who hear the Word of God and keep it." — Luke 11:28</div>
          </div>
          <div class="stream-offline__next">
            <div class="stream-offline__next-label">Next Service</div>
            <div class="stream-offline__next-time" id="nextServiceTime">Loading...</div>
          </div>
        </div>
        <div class="stream-panel__footer">
          <span style="font-size:13px;color:var(--text-dim);">Can't wait? Browse our sermon archive below.</span>
          <a href="sermons.html" class="btn btn-outline" style="font-size:13px;padding:10px 22px;">Watch Past Sermons →</a>
        </div>
      </div>
    `;

    setNextServiceTime();
  }
}

function setNextServiceTime() {
  const el = document.getElementById('nextServiceTime');
  if (!el) return;

  const now = new Date();
  let nextService = null;
  let minDiff = Infinity;

  LIVE_CONFIG.services.forEach(service => {
    // Find next occurrence of this service day
    let daysUntil = (service.day - now.getDay() + 7) % 7;
    if (daysUntil === 0) {
      // Is it still today but hasn't started?
      const todayService = new Date();
      todayService.setHours(service.hour, service.minute, 0, 0);
      if (now < todayService) {
        daysUntil = 0;
      } else {
        daysUntil = 7;
      }
    }

    const next = new Date();
    next.setDate(now.getDate() + daysUntil);
    next.setHours(service.hour, service.minute, 0, 0);

    const diff = next - now;
    if (diff < minDiff) {
      minDiff = diff;
      nextService = { ...service, date: next };
    }
  });

  if (nextService) {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    el.textContent = `${dayNames[nextService.day]} · ${nextService.time}`;
  }
}

// =============================================
// COUNTDOWN TIMER
// =============================================
function initCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now = new Date();
  let minDiff = Infinity;
  let nextDate = null;

  LIVE_CONFIG.services.forEach(service => {
    let daysUntil = (service.day - now.getDay() + 7) % 7;
    if (daysUntil === 0) {
      const todaySvc = new Date();
      todaySvc.setHours(service.hour, service.minute, 0, 0);
      daysUntil = now < todaySvc ? 0 : 7;
    }
    const next = new Date();
    next.setDate(now.getDate() + daysUntil);
    next.setHours(service.hour, service.minute, 0, 0);

    const diff = next - now;
    if (diff < minDiff) {
      minDiff = diff;
      nextDate = next;
    }
  });

  if (!nextDate) return;

  const totalSecs = Math.floor(minDiff / 1000);
  const days    = Math.floor(totalSecs / 86400);
  const hours   = Math.floor((totalSecs % 86400) / 3600);
  const minutes = Math.floor((totalSecs % 3600) / 60);
  const seconds = totalSecs % 60;

  setCountdownUnit('cdDays',    days);
  setCountdownUnit('cdHours',   hours);
  setCountdownUnit('cdMinutes', minutes);
  setCountdownUnit('cdSeconds', seconds);

  const nextEl = document.getElementById('countdownNext');
  if (nextEl) {
    const dayName = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][nextDate.getDay()];
    nextEl.textContent = `Next: ${dayName} service`;
  }
}

function setCountdownUnit(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = String(val).padStart(2, '0');
}

// =============================================
// SCHEDULE
// =============================================
function buildSchedule() {
  const list = document.getElementById('scheduleList');
  if (!list) return;

  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const today = new Date().getDay();

  list.innerHTML = LIVE_CONFIG.services.map(service => {
    const isNext = service.day === today ||
      ((service.day - today + 7) % 7 === (
        LIVE_CONFIG.services.reduce((min, s) => {
          const d = (s.day - today + 7) % 7;
          return d < min ? d : min;
        }, 7)
      ));

    return `
      <div class="schedule-item${isNext ? ' next-up' : ''}">
        <div class="schedule-item__day">${dayNames[service.day]}</div>
        <div class="schedule-item__info">
          <div class="schedule-item__name">${service.name}</div>
          <div class="schedule-item__time">${service.time} · via Zoom</div>
        </div>
        ${isNext ? '<div class="schedule-item__badge">Next</div>' : ''}
      </div>
    `;
  }).join('');
}

// =============================================
// COPY TO CLIPBOARD
// =============================================
function copyToClipboard(text, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    const original = btnEl.textContent;
    btnEl.textContent = 'Copied!';
    btnEl.style.color = 'var(--gold)';
    setTimeout(() => {
      btnEl.textContent = original;
      btnEl.style.color = '';
    }, 2000);
  });
}

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  initLiveStatus();
  buildSchedule();
  initCountdown();
});
