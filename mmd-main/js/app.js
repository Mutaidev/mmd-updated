// ============================================================
// MAMA MBOGA DIGITAL — js/app.js
// ============================================================

import { Auth, VendorService } from './data.js';

// ---- VENDOR TYPE ICONS ----
function getVendorIcon(type) {
  const icons = {
    mama_mboga: `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><path d="M12 2a10 10 0 0 1 0 20"/><path d="M12 2a10 10 0 0 0 0 20"/><path d="M2 12h20"/><path d="M12 2c-2.76 4-4 8-4 10s1.24 6 4 10"/><path d="M12 2c2.76 4 4 8 4 10s-1.24 6-4 10"/></svg>`,
    kinyozi:    `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
    fundi:      `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z"/></svg>`,
    electrician:`<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    mkokoteni:  `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    hardware:   `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
    chemist:    `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  };
  return `<div style="width:48px;height:48px;">${icons[type] || icons.hardware}</div>`;
}

export function getVendorIconSmall(type) {
  const defs = {
    mama_mboga: `<path d="M12 2a10 10 0 0 1 0 20"/><path d="M12 2a10 10 0 0 0 0 20"/><path d="M2 12h20"/>`,
    kinyozi:    `<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/>`,
    fundi:      `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z"/>`,
    electrician:`<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
    mkokoteni:  `<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>`,
    hardware:   `<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/>`,
    chemist:    `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>`,
  };
  return defs[type] || defs.hardware;
}

// ---- TOAST ----
export function showToast(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ---- VENDOR MODAL ----
export async function openVendorModal(vendorId) {
  const vendor  = await VendorService.getById(vendorId);
  if (!vendor) return;
  const modal   = document.getElementById('vendorModal');
  const content = document.getElementById('modalContent');

  const starsHtml = Array.from({length: 5}, (_, i) =>
    `<svg class="review-star" viewBox="0 0 24 24" style="fill:${i < Math.round(vendor.rating) ? '#f5a623' : '#e0e0e0'};width:14px;height:14px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  ).join('');

  const stockTags  = vendor.stock.map(s => `<span class="modal-tag">${s}</span>`).join('');

  const reviewsHtml = vendor.reviews.map(r => {
    const rStars = Array.from({length: 5}, (_, i) =>
      `<svg class="review-star" viewBox="0 0 24 24" style="fill:${i < r.stars ? '#f5a623' : '#e0e0e0'};width:12px;height:12px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    ).join('');
    return `
      <div class="review-item">
        <div class="review-top">
          <span class="reviewer-name">${r.name}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <div class="review-stars">${rStars}</div>
        <div class="review-text">${r.text}</div>
      </div>`;
  }).join('');

  const user = await Auth.getUser();
  const reviewForm = user ? `
    <div class="review-form">
      <div class="review-form-title">Leave a review</div>
      <div class="star-rating" id="starRating">
        ${[5,4,3,2,1].map(n => `
          <input type="radio" name="stars" id="star${n}" value="${n}">
          <label for="star${n}">
            <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </label>`).join('')}
      </div>
      <textarea id="reviewText" class="form-textarea" placeholder="Share your experience…" style="margin-top:12px;"></textarea>
      <button class="btn btn-primary btn-full" style="margin-top:12px;" onclick="window._submitReview('${vendor.id}')">Post review</button>
    </div>` :
    `<p style="font-size:14px;color:var(--fg-3);text-align:center;margin-top:16px;">
      <a href="login.html" style="color:var(--accent);font-weight:500;">Sign in</a> to leave a review.
    </p>`;

  const iconInner = getVendorIconSmall(vendor.type);

  content.innerHTML = `
    <div class="modal-header-band">
      <div class="modal-vendor-header">
        <div class="modal-vendor-icon">
          <svg viewBox="0 0 24 24" style="width:26px;height:26px;stroke:var(--accent);stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round;">${iconInner}</svg>
        </div>
        <div>
          <div class="modal-vendor-name">${vendor.name}</div>
          <div class="modal-vendor-type">${vendor.category} &middot; ${vendor.estate}</div>
          <span class="modal-status ${vendor.isOpen ? 'open' : 'closed'}">
            <span class="modal-status-dot"></span>
            ${vendor.isOpen ? 'Open now' : 'Closed'}
          </span>
        </div>
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-info-grid">
        <div class="modal-info-item">
          <div class="modal-info-label">Rating</div>
          <div class="modal-info-value">${vendor.rating} <span style="font-size:12px;color:var(--fg-4);">(${vendor.reviewCount} reviews)</span></div>
        </div>
        <div class="modal-info-item">
          <div class="modal-info-label">Hours</div>
          <div class="modal-info-value">${vendor.openHours}</div>
        </div>
        <div class="modal-info-item">
          <div class="modal-info-label">Address</div>
          <div class="modal-info-value">${vendor.address}</div>
        </div>
        <div class="modal-info-item">
          <div class="modal-info-label">Phone</div>
          <div class="modal-info-value"><a href="tel:${vendor.phone}">${vendor.phone}</a></div>
        </div>
      </div>
      <div class="modal-section-label">Available</div>
      <div class="modal-tags">${stockTags}</div>
      <div class="modal-desc">${vendor.description}</div>
      <div class="modal-reviews-header">
        <span class="modal-reviews-title">Reviews (${vendor.reviewCount})</span>
      </div>
      ${reviewsHtml}
      ${reviewForm}
      <div class="modal-actions">
        <a href="tel:${vendor.phone}" class="btn btn-primary">Call</a>
        <a href="https://wa.me/${vendor.whatsapp}" target="_blank" rel="noopener" class="btn btn-secondary">WhatsApp</a>
        <button class="btn btn-ghost" onclick="window._flyToVendor('${vendor.id}')">View on map</button>
      </div>
    </div>`;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeModal() {
  document.getElementById('vendorModal')?.classList.remove('active');
  document.body.style.overflow = '';
}

// Exposed to inline onclick handlers in modal HTML
window._flyToVendor = async (vendorId) => {
  const vendor = await VendorService.getById(vendorId);
  if (!vendor || !window.mainMapInstance) return;
  closeModal();
  window.mainMapInstance.flyTo([vendor.location.lat, vendor.location.lng], 16, { duration: 1.2 });
  setTimeout(() => highlightSidebarItem(vendorId), 1300);
  document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
};

window._submitReview = async (vendorId) => {
  const user = await Auth.getUser();
  if (!user) { showToast('Please sign in to review.', 'error'); return; }
  const starsInput = document.querySelector('#starRating input[name="stars"]:checked');
  const textInput  = document.getElementById('reviewText');
  if (!starsInput) { showToast('Please select a star rating.', 'warning'); return; }
  if (!textInput.value.trim()) { showToast('Please write your review.', 'warning'); return; }
  const result = await VendorService.addReview(vendorId, {
    reviewer: user.user_metadata?.name || user.email,
    stars:    parseInt(starsInput.value),
    body:     textInput.value.trim()
  });
  if (result.ok) {
    showToast('Review posted. Thank you!');
    closeModal();
    setTimeout(() => openVendorModal(vendorId), 500);
  } else {
    showToast('Could not post review.', 'error');
  }
};

// Make openVendorModal available to inline onclick in HTML cards
window.openVendorModal = openVendorModal;
window.closeModal      = closeModal;

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('vendorModal');
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});

// ---- FEATURED CARDS ----
export async function renderFeaturedCards() {
  const container = document.getElementById('featuredCards');
  if (!container) return;
  const all = await VendorService.getAll();
  const top = [...all].sort((a, b) => b.rating - a.rating).slice(0, 6);
  container.innerHTML = top.map(v => {
    const starsHtml = Array.from({length: 5}, (_, i) =>
      `<svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:${i < Math.round(v.rating) ? '#f5a623' : '#e0e0e0'};"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    ).join('');
    const iconSvg = `<svg viewBox="0 0 24 24" style="width:48px;height:48px;stroke:#1a7a3c;stroke-width:1.4;fill:none;stroke-linecap:round;stroke-linejoin:round;">${getVendorIconSmall(v.type)}</svg>`;
    return `
      <div class="vendor-card" onclick="openVendorModal('${v.id}')">
        <div class="card-img">${iconSvg}</div>
        <div class="card-body">
          <div class="card-header">
            <div class="card-name">${v.name}</div>
            <span class="card-status ${v.isOpen ? 'open' : 'closed'}">${v.isOpen ? 'Open' : 'Closed'}</span>
          </div>
          <div class="card-location">
            <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${v.estate}
          </div>
          <div class="card-rating">
            <div class="stars-bar">${starsHtml}</div>
            <span class="rating-count">${v.rating} (${v.reviewCount})</span>
          </div>
          <div class="card-footer">
            <span class="card-category">${v.category}</span>
            <button class="btn btn-primary btn-sm">View</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ---- ANIMATED STATS ----
function animateCount(el, target, suffix = '') {
  let count = 0;
  const step = Math.ceil(target / 50);
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count + suffix;
    if (count >= target) clearInterval(timer);
  }, 30);
}

export async function initStats() {
  const all      = await VendorService.getAll();
  const open     = await VendorService.getOpen();
  const totalEl  = document.getElementById('totalVendors');
  const openEl   = document.getElementById('openNow');
  if (totalEl) animateCount(totalEl, all.length, '+');
  if (openEl)  animateCount(openEl, open.length);
}

// ---- SEARCH ----
export function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  let debounceTimer;
  input.addEventListener('input', e => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => handleSearch(e.target.value), 300);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      clearTimeout(debounceTimer);
      handleSearch(e.target.value);
      document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// handleSearch is defined in map.js and exposed on window
async function handleSearch(query) {
  const vendors = query.trim()
    ? await VendorService.search(query)
    : await VendorService.getAll();
  if (window.renderMarkers) window.renderMarkers(vendors);
  if (window.renderSidebar) window.renderSidebar(vendors);
}

// ---- NAVBAR ----
export function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');
  hamburger?.addEventListener('click', () => navLinks?.classList.toggle('open'));
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', async () => {
  await initStats();
  await renderFeaturedCards();
  initSearch();
  initNavbar();

  const user = await Auth.getUser();
  if (user) {
    const navActions = document.querySelector('.nav-actions');
    if (navActions) {
      navActions.innerHTML = `
        <span style="font-size:14px;color:var(--fg-3);">${user.user_metadata?.name || 'Account'}</span>
        <button class="btn btn-secondary btn-sm" onclick="Auth.logOut()">Sign out</button>`;
    }
  }
});
