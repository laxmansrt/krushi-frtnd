/* ═══════════════════════════════════════════════
   KRISHIRENT AI — OFFLINE FIRST MODE
   New standalone file.
   Does NOT modify any existing file.
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── CONFIG ─── */
  const DB_NAME    = 'krishirent_offline_db';
  const DB_VERSION = 1;
  const CACHE_KEY  = 'equipment_list';

  /* ─── STATE ─── */
  let offlineDB = null;

  /* ══════════════════════════════
     INDEXEDDB SETUP
     Stores queued actions + cached data
  ══════════════════════════════ */
  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = function (event) {
        const database = event.target.result;

        /* Queue store — holds actions done while offline */
        if (!database.objectStoreNames.contains('action_queue')) {
          database.createObjectStore('action_queue', {
            keyPath: 'id',
            autoIncrement: true
          });
        }

        /* Cache store — holds equipment data for offline browsing */
        if (!database.objectStoreNames.contains('data_cache')) {
          database.createObjectStore('data_cache', {
            keyPath: 'cacheKey'
          });
        }
      };

      request.onsuccess  = (e) => { offlineDB = e.target.result; resolve(offlineDB); };
      request.onerror    = ()  => reject(request.error);
    });
  }

  /* ══════════════════════════════
     QUEUE SYSTEM
     Saves offline actions to IndexedDB
     Flushes them when back online
  ══════════════════════════════ */
  function addToQueue(actionType, actionData) {
    if (!offlineDB) return;
    const transaction = offlineDB.transaction('action_queue', 'readwrite');
    const store       = transaction.objectStore('action_queue');
    store.add({
      actionType : actionType,
      actionData : actionData,
      savedAt    : Date.now()
    });
    console.log('[KrishiOffline] Queued action:', actionType);
  }

  function flushAllQueued() {
    if (!offlineDB || !navigator.onLine) return;

    const transaction = offlineDB.transaction('action_queue', 'readwrite');
    const store       = transaction.objectStore('action_queue');
    const getAll      = store.getAll();

    getAll.onsuccess = function () {
      const actions = getAll.result;
      if (!actions.length) {
        console.log('[KrishiOffline] Queue empty — nothing to sync');
        return;
      }

      console.log('[KrishiOffline] Syncing', actions.length, 'queued actions...');

      actions.forEach(function (action) {
        /* Send each action to Firebase when online */
        /* Production: call your Firebase service here per action type */
        console.log('[KrishiOffline] Syncing:', action.actionType, action.actionData);

        /* Delete from queue after processing */
        const deleteTx = offlineDB.transaction('action_queue', 'readwrite');
        deleteTx.objectStore('action_queue').delete(action.id);
      });

      setStatus('online');
    };
  }

  /* ══════════════════════════════
     DATA CACHE SYSTEM
     Caches equipment data locally
  ══════════════════════════════ */
  function saveToCache(key, data) {
    if (!offlineDB) return;
    const transaction = offlineDB.transaction('data_cache', 'readwrite');
    transaction.objectStore('data_cache').put({
      cacheKey  : key,
      data      : data,
      savedAt   : Date.now()
    });
    console.log('[KrishiOffline] Cached data for key:', key);
  }

  function getFromCache(key) {
    return new Promise(function (resolve) {
      if (!offlineDB) { resolve(null); return; }
      const transaction = offlineDB.transaction('data_cache', 'readonly');
      const request     = transaction.objectStore('data_cache').get(key);
      request.onsuccess = () => resolve(request.result ? request.result.data : null);
      request.onerror   = () => resolve(null);
    });
  }

  /* ══════════════════════════════
     CONNECTIVITY INDICATOR
     Green bar = online
     Red bar   = offline
     Gold bar  = syncing
  ══════════════════════════════ */
  let statusBar  = null;
  let statusPill = null;

  function buildConnectivityUI() {

    /* Top status bar — 3px line at very top of screen */
    statusBar = document.createElement('div');
    statusBar.id = 'krishiOfflineBar';
    statusBar.style.cssText = [
      'position: fixed',
      'top: 0',
      'left: 0',
      'right: 0',
      'height: 3px',
      'z-index: 999999',
      'transition: background-color 0.5s ease',
      'pointer-events: none',
    ].join(';');
    document.body.appendChild(statusBar);

    /* Status pill — small label shown when offline or syncing */
    statusPill = document.createElement('div');
    statusPill.id = 'krishiOfflinePill';
    statusPill.style.cssText = [
      'position: fixed',
      'top: 10px',
      'left: 50%',
      'transform: translateX(-50%)',
      'background: #0A1F0E',
      'border-radius: 99px',
      'padding: 5px 14px',
      'font-family: DM Sans, sans-serif',
      'font-size: 11px',
      'font-weight: 500',
      'z-index: 999998',
      'display: none',
      'align-items: center',
      'gap: 6px',
      'white-space: nowrap',
      'pointer-events: none',
      'box-shadow: 0 2px 12px rgba(0,0,0,0.4)',
    ].join(';');
    document.body.appendChild(statusPill);
  }

  function setStatus(status) {
    if (!statusBar || !statusPill) return;

    const config = {
      online  : { barColor: '#2ECC71', dotColor: '#2ECC71', label: 'Live',          showPill: false, animate: false },
      offline : { barColor: '#FF2D55', dotColor: '#FF2D55', label: 'Offline — cached data', showPill: true,  animate: false },
      syncing : { barColor: '#F5A623', dotColor: '#F5A623', label: 'Syncing...',     showPill: true,  animate: true  },
    };

    const c = config[status] || config.online;

    /* Update bar color */
    statusBar.style.backgroundColor = c.barColor;

    /* Update pill */
    statusPill.style.borderColor = c.barColor + '44';
    statusPill.style.border      = '1px solid ' + c.barColor + '44';
    statusPill.innerHTML = `
      <span style="
        width: 6px; height: 6px; border-radius: 50%;
        background: ${c.dotColor};
        display: inline-block;
        ${c.animate ? 'animation: krishiOfflinePulse 1s infinite;' : ''}
      "></span>
      <span style="color: ${c.dotColor};">${c.label}</span>`;

    statusPill.style.display = c.showPill ? 'flex' : 'none';
  }

  /* ══════════════════════════════
     OFFLINE TOAST NOTIFICATION
     Shows when action is queued offline
  ══════════════════════════════ */
  function showOfflineToast(message) {
    const existing = document.getElementById('krishiOfflineToast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'krishiOfflineToast';
    toast.style.cssText = [
      'position: fixed',
      'bottom: 110px',
      'left: 50%',
      'transform: translateX(-50%)',
      'background: #0A1F0E',
      'border: 1px solid rgba(245,166,35,0.4)',
      'border-radius: 12px',
      'padding: 10px 18px',
      'font-family: DM Sans, sans-serif',
      'font-size: 12px',
      'color: #F5A623',
      'z-index: 99990',
      'white-space: nowrap',
      'animation: krishiToastIn 0.25s ease',
      'pointer-events: none',
    ].join(';');
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3500);
  }

  /* ══════════════════════════════
     PUBLIC API
     Used by other parts of the app
     to queue offline actions safely
  ══════════════════════════════ */
  window.KrishiOffline = {

    isOnline: function ()       { return navigator.onLine; },
    isOffline: function ()      { return !navigator.onLine; },

    /* Queue a booking when offline */
    queueBooking: function (bookingData) {
      addToQueue('booking_request', bookingData);
      showOfflineToast('Booking saved — will confirm when back online');
    },

    /* Queue a chat message when offline */
    queueMessage: function (messageData) {
      addToQueue('chat_message', messageData);
      showOfflineToast('Message saved — will send when back online');
    },

    /* Queue equipment status update */
    queueStatusUpdate: function (updateData) {
      addToQueue('equipment_status', updateData);
    },

    /* Save equipment list to cache */
    cacheEquipment: function (equipmentList) {
      saveToCache(CACHE_KEY, equipmentList);
    },

    /* Get cached equipment list */
    getCachedEquipment: function () {
      return getFromCache(CACHE_KEY);
    },

    /* Show offline toast manually */
    toast: showOfflineToast,
  };

  /* ══════════════════════════════
     CONNECTIVITY EVENT LISTENERS
  ══════════════════════════════ */
  window.addEventListener('online', function () {
    console.log('[KrishiOffline] Back online — syncing queue...');
    setStatus('syncing');
    setTimeout(function () {
      flushAllQueued();
    }, 800);
  });

  window.addEventListener('offline', function () {
    console.log('[KrishiOffline] Gone offline');
    setStatus('offline');
    showOfflineToast('You are offline — browsing cached data');
  });

  /* ══════════════════════════════
     SERVICE WORKER REGISTRATION
  ══════════════════════════════ */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) {
      console.log('[KrishiOffline] Service Worker not supported');
      return;
    }
    navigator.serviceWorker.register('/sw.js')
      .then(function () {
        console.log('[KrishiOffline] Service Worker registered');
      })
      .catch(function () {
        console.log('[KrishiOffline] Service Worker skipped (local dev is fine)');
      });
  }

  /* ══════════════════════════════
     INJECT ANIMATION KEYFRAMES
     Safe — adds to <head>, not to style.css
  ══════════════════════════════ */
  function injectKeyframes() {
    const style = document.createElement('style');
    style.id    = 'krishiOfflineKeyframes';
    style.textContent = `
      @keyframes krishiOfflinePulse {
        0%,100% { opacity: 1; }
        50%      { opacity: 0.35; }
      }
      @keyframes krishiToastIn {
        from { opacity: 0; transform: translateX(-50%) translateY(8px); }
        to   { opacity: 1; transform: translateX(-50%) translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  /* ══════════════════════════════
     INITIALISE
  ══════════════════════════════ */
  async function init() {
    try {
      await openDatabase();
      injectKeyframes();
      buildConnectivityUI();
      setStatus(navigator.onLine ? 'online' : 'offline');
      registerServiceWorker();
      console.log('[KrishiOffline] Ready. Online:', navigator.onLine);
    } catch (err) {
      console.warn('[KrishiOffline] Init error (non-critical):', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
