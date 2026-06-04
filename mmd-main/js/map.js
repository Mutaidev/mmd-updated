// ============================================================
// MAMA MBOGA DIGITAL — js/map.js
// ============================================================

import { VendorService } from './data.js';
import { getVendorIconSmall, openVendorModal } from './app.js';

window.mainMapInstance = null;
let miniMapInstance    = null;
let markersLayer       = null;
let currentFilter      = 'all';
let userCoords         = { lat: -1.2921, lng: 36.8219 };

const MARKER_COLORS = {
  mama_mboga:  '#1a7a3c',
  kinyozi:     '#4a4a4a',
  fundi:       '#2176ae',
  electrician: '#bf5a00',
  mkokoteni:   '#6d4c8f',
  hardware:    '#8b4513',
  chemist:     '#c0392b',
  default:     '#555'
};

function createCustomIcon(vendor) {
  const color   = MARKER_COLORS[vendor.type] || MARKER_COLORS.default;
  const opacity = vendor.isOpen ? '1' : '0.45';
  const html = `
    <div style="position:relative;width:32px;height:40px;">
      <svg viewBox="0 0 32 40" style="width:32px;height:40px;display:block;opacity:${opacity};">
        <path d="M16 0C9.373 0 4 5.373 4 12c0 9 12 28 12 28S28 21 28 12C28 5.373 22.627 0 16 0z"
          fill="${color}" stroke="white" stroke-width="1.5"/>
        <circle cx="16" cy="12" r="5" fill="white" fill-opacity="0.9"/>
      </svg>
    </div>`;
  return L.divIcon({ className: '', html, iconSize: [32, 40], iconAnchor: [16, 40], popupAnchor: [0, -42] });
}

function buildPopupHtml(vendor) {
  const statusColor = vendor.isOpen ? '#1a7a3c' : '#c0392b';
  const statusBg    = vendor.isOpen ? 'rgba(26,122,60,0.08)' : 'rgba(192,57,43,0.08)';
  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;min-width:200px;padding:4px;">
      <div style="font-weight:600;font-size:14px;color:#1d1d1f;margin-bottom:3px;">${vendor.name}</div>
      <div style="font-size:12px;color:#6e6e73;margin-bottom:10px;">${vendor.category}</div>
      <div style="display:inline-block;padding:3px 10px;border-radius:100px;font-size:11px;font-weight:600;
        background:${statusBg};color:${statusColor};margin-bottom:10px;">
        ${vendor.isOpen ? 'Open now' : 'Closed'}
      </div>
      <div style="font-size:12px;color:#6e6e73;margin-bottom:6px;">${vendor.estate}</div>
      <div style="font-size:13px;color:#f5a623;margin-bottom:12px;">
        ${'★'.repeat(Math.round(vendor.rating))}${'☆'.repeat(5 - Math.round(vendor.rating))}
        <span style="color:#6e6e73;">&nbsp;${vendor.rating}</span>
      </div>
      <button onclick="openVendorModal('${vendor.id}')"
        style="width:100%;padding:9px;background:#1a7a3c;color:white;border:none;border-radius:8px;
          font-weight:600;font-size:13px;cursor:pointer;">
        View details
      </button>
    </div>`;
}

async function initMainMap() {
  if (!document.getElementById('mainMap')) return;
  window.mainMapInstance = L.map('mainMap', {
    center: [userCoords.lat, userCoords.lng],
    zoom: 13,
    zoomControl: true
  });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(window.mainMapInstance);
  markersLayer = L.layerGroup().addTo(window.mainMapInstance);
  const vendors = await VendorService.getAll();
  renderMarkers(vendors);
  renderSidebar(vendors);
}

async function initMiniMap() {
  if (!document.getElementById('miniMap')) return;
  miniMapInstance = L.map('miniMap', {
    center: [-1.2921, 36.8219],
    zoom: 12,
    zoomControl: false,
    dragging: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    attributionControl: false
  });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 })
    .addTo(miniMapInstance);
  const vendors = await VendorService.getAll();
  vendors.forEach(v => {
    L.marker([v.location.lat, v.location.lng], { icon: createCustomIcon(v) })
      .addTo(miniMapInstance);
  });
}

function renderMarkers(vendors) {
  if (!markersLayer) return;
  markersLayer.clearLayers();
  vendors.forEach(vendor => {
    const marker = L.marker([vendor.location.lat, vendor.location.lng], {
      icon: createCustomIcon(vendor)
    });
    marker.bindPopup(buildPopupHtml(vendor), { maxWidth: 240 });
    marker.on('click', () => highlightSidebarItem(vendor.id));
    markersLayer.addLayer(marker);
  });
}

function renderSidebar(vendors) {
  const list = document.getElementById('vendorList');
  if (!list) return;
  if (vendors.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--fg-4);padding:32px 16px;font-size:14px;">No vendors found</div>';
    return;
  }
  list.innerHTML = vendors.map(v => {
    const iconInner = getVendorIconSmall(v.type);
    return `
      <div class="vendor-list-item" onclick="openVendorModal('${v.id}')" id="sidebar-${v.id}">
        <div class="vendor-type-mark">
          <svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:var(--accent);stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round;">${iconInner}</svg>
        </div>
        <div class="vendor-list-info">
          <div class="vendor-list-name">${v.name}</div>
          <div class="vendor-list-meta">${v.estate} &middot; ${v.category}</div>
        </div>
        <span class="vendor-list-status ${v.isOpen ? 'open' : 'closed'}"></span>
      </div>`;
  }).join('');
}

function highlightSidebarItem(vendorId) {
  document.querySelectorAll('.vendor-list-item').forEach(el => el.classList.remove('active'));
  const el = document.getElementById(`sidebar-${vendorId}`);
  if (el) {
    el.classList.add('active');
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

async function filterVendors(type) {
  currentFilter = type;
  document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
  document.querySelector(`[data-cat="${type}"]`)?.classList.add('active');
  const vendors = await VendorService.getByType(type);
  renderMarkers(vendors);
  renderSidebar(vendors);
}

async function locateUser() {
  if (!navigator.geolocation) {
    alert('Geolocation not supported by your browser.');
    return;
  }
  navigator.geolocation.getCurrentPosition(async pos => {
    userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    if (window.mainMapInstance) {
      window.mainMapInstance.flyTo([userCoords.lat, userCoords.lng], 14, { duration: 1.5 });
    }
    if (userMarker) userMarker.remove();
    userMarker = L.circleMarker([userCoords.lat, userCoords.lng], {
      radius: 8, fillColor: '#007aff', color: 'white', weight: 2, fillOpacity: 1
    }).addTo(window.mainMapInstance).bindPopup('You are here');
  }, () => alert('Could not get your location.'));
}

// Expose to inline HTML onclick attributes
window.filterVendors      = filterVendors;
window.locateUser         = locateUser;
window.renderMarkers      = renderMarkers;
window.renderSidebar      = renderSidebar;
window.highlightSidebarItem = highlightSidebarItem;

document.addEventListener('DOMContentLoaded', () => {
  initMainMap();
  initMiniMap();
});
