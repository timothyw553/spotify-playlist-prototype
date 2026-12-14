(() => {
  "use strict";

  // ============================================================
  // Bespoke SVG Album Art & Icon Helpers (zero external assets)
  // ============================================================
  const ART_PALETTES = {
    midnight: ["#131c36", "#2b4570", "#e06d53", "#f6bd60"],
    synth: ["#1d1135", "#6d28d9", "#ec4899", "#38bdf8"],
    retro: ["#16222a", "#3a6073", "#f59e0b", "#fde68a"],
    velvet: ["#2a1215", "#7f1d1d", "#fb7185", "#fda4af"],
    mint: ["#0f2922", "#115e59", "#1db954", "#a7f3d0"],
    sunset: ["#2b192e", "#9d174d", "#f97316", "#fed7aa"],
    slate: ["#18181b", "#3f3f46", "#a1a1aa", "#f4f4f5"],
    cobalt: ["#0f172a", "#1d4ed8", "#60a5fa", "#dbeafe"],
    amber: ["#291709", "#92400e", "#f59e0b", "#fef3c7"],
    plum: ["#1e102f", "#581c87", "#c084fc", "#f3e8ff"]
  };

  function getAlbumArtSvg(art) {
    const pal = ART_PALETTES[art.palette] || ART_PALETTES.midnight;
    const [c0, c1, c2, c3] = pal;
    const motif = art.pattern || "vinyl";

    let shape = "";
    switch (motif) {
      case "vinyl":
        shape = `
          <rect width="64" height="64" fill="${c0}" />
          <polygon points="0,64 64,22 64,64" fill="${c1}" opacity="0.85" />
          <circle cx="32" cy="32" r="20" fill="${c2}" opacity="0.22" />
          <circle cx="32" cy="32" r="15" fill="#101216" />
          <circle cx="32" cy="32" r="6" fill="${c3}" />
          <circle cx="32" cy="32" r="2" fill="${c0}" />
        `;
        break;
      case "horizon":
        shape = `
          <rect width="64" height="64" fill="${c0}" />
          <rect x="0" y="0" width="64" height="36" fill="${c1}" opacity="0.7" />
          <circle cx="32" cy="35" r="14" fill="${c2}" />
          <rect x="0" y="36" width="64" height="28" fill="${c0}" />
          <rect x="8" y="40" width="48" height="2.5" fill="${c3}" opacity="0.85" />
          <rect x="14" y="46" width="36" height="2" fill="${c2}" opacity="0.7" />
          <rect x="20" y="52" width="24" height="2" fill="${c3}" opacity="0.45" />
        `;
        break;
      case "prism":
        shape = `
          <rect width="64" height="64" fill="${c0}" />
          <polygon points="8,54 32,12 56,54" fill="${c1}" />
          <polygon points="18,50 32,22 46,50" fill="none" stroke="${c3}" stroke-width="2.2" />
          <line x1="0" y1="36" x2="26" y2="32" stroke="#ffffff" stroke-width="2" opacity="0.8" />
          <polygon points="36,30 64,22 64,42" fill="${c2}" opacity="0.85" />
        `;
        break;
      case "waves":
        shape = `
          <rect width="64" height="64" fill="${c0}" />
          <circle cx="48" cy="16" r="18" fill="${c1}" opacity="0.75" />
          <path d="M0 36 Q16 24 32 36 T64 36 L64 64 L0 64 Z" fill="${c2}" opacity="0.85" />
          <path d="M0 46 Q18 36 34 46 T64 44 L64 64 L0 64 Z" fill="${c3}" opacity="0.65" />
        `;
        break;
      case "grid":
        shape = `
          <rect width="64" height="64" fill="${c0}" />
          <rect x="6" y="6" width="24" height="24" rx="4" fill="${c1}" />
          <rect x="34" y="6" width="24" height="24" rx="12" fill="${c2}" />
          <rect x="6" y="34" width="24" height="24" rx="12" fill="${c3}" opacity="0.9" />
          <rect x="34" y="34" width="24" height="24" rx="4" fill="${c1}" opacity="0.75" />
        `;
        break;
      default: // orbit
        shape = `
          <rect width="64" height="64" fill="${c0}" />
          <circle cx="32" cy="32" r="24" fill="${c1}" opacity="0.45" />
          <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-24 32 32)" fill="none" stroke="${c3}" stroke-width="2.2" />
          <circle cx="32" cy="32" r="9" fill="${c2}" />
          <circle cx="48" cy="20" r="3" fill="${c3}" />
        `;
        break;
    }

    return `<svg viewBox="0 0 64 64" aria-hidden="true">${shape}</svg>`;
  }

  function renderMosaicHtml(tracks, fallbackColor) {
    if (!tracks || tracks.length === 0) {
      return `<div class="mosaic-single"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${escapeHtml(fallbackColor || "#282828")}" /><circle cx="32" cy="32" r="14" fill="rgba(255,255,255,0.12)" /></svg></div>`;
    }
    if (tracks.length < 4) {
      return `<div class="mosaic-single">${getAlbumArtSvg(tracks[0].art)}</div>`;
    }
    return tracks.slice(0, 4).map((t) => getAlbumArtSvg(t.art)).join("");
  }

  // ============================================================
  // Initial Dataset (5 realistic playlists)
  // ============================================================
  let nextEntrySeq = 1;
  let nextChangeSeq = 1;

  function makeEntry(songId, title, artist, durationSec, explicit, palette, pattern, addedOrder) {
    return {
      entryId: `e_${nextEntrySeq++}`,
      songId,
      title,
      artist,
      durationSec,
      explicit,
      addedOrder,
      art: { palette, pattern }
    };
  }

  function buildInitialPlaylists() {
    nextEntrySeq = 1;
    return [
      {
        id: "late-night-study",
        name: "Late Night Study Mix",
        description: "Ambient synths, late-night R&B, and mellow focus cuts.",
        accent: "#244768",
        tracks: [
          makeEntry("s1", "Midnight City", "M83", 243, false, "synth", "horizon", 1),
          makeEntry("s2", "Nightcall", "Kavinsky", 258, false, "velvet", "grid", 2),
          makeEntry("s3", "Resonance", "HOME", 212, false, "retro", "prism", 3),
          makeEntry("s4", "Nights", "Frank Ocean", 307, true, "mint", "waves", 4),
          makeEntry("s5", "Chamber of Reflection", "Mac DeMarco", 231, false, "cobalt", "vinyl", 5),
          makeEntry("s6", "Redbone", "Childish Gambino", 326, true, "plum", "orbit", 6),
          makeEntry("s7", "After Hours", "The Weeknd", 361, true, "velvet", "horizon", 7),
          makeEntry("s8", "Space Song", "Beach House", 320, false, "slate", "orbit", 8),
          makeEntry("s9", "Electric Feel", "MGMT", 229, false, "synth", "prism", 9),
          makeEntry("s10", "Pink + White", "Frank Ocean", 184, false, "sunset", "waves", 10),
          makeEntry("s11", "Sunset Lover", "Petit Biscuit", 237, false, "amber", "horizon", 11),
          makeEntry("s12", "Genesis", "Grimes", 255, false, "plum", "grid", 12),
          makeEntry("s13", "Teardrop", "Massive Attack", 330, false, "midnight", "vinyl", 13),
          makeEntry("s14", "Intro", "The xx", 127, false, "slate", "prism", 14),
          makeEntry("s15", "Shelter", "Porter Robinson & Madeon", 219, false, "cobalt", "waves", 15),
          makeEntry("s16", "Aruarian Dance", "Nujabes", 250, false, "mint", "orbit", 16)
        ]
      },
      {
        id: "workout-energy",
        name: "Workout Energy",
        description: "High-tempo anthems and heavy bass for max effort sets.",
        accent: "#7a2029",
        tracks: [
          makeEntry("w1", "POWER", "Kanye West", 292, true, "velvet", "prism", 1),
          makeEntry("w2", "Till I Collapse", "Eminem", 297, true, "slate", "grid", 2),
          makeEntry("w3", "Blinding Lights", "The Weeknd", 200, false, "synth", "horizon", 3),
          makeEntry("w4", "DNA.", "Kendrick Lamar", 185, true, "amber", "vinyl", 4),
          makeEntry("w5", "Can't Hold Us", "Macklemore & Ryan Lewis", 258, false, "cobalt", "waves", 5),
          makeEntry("w6", "HUMBLE.", "Kendrick Lamar", 177, true, "velvet", "orbit", 6),
          makeEntry("w7", "Titanium", "David Guetta ft. Sia", 245, false, "midnight", "prism", 7),
          makeEntry("w8", "Harder, Better, Faster, Stronger", "Daft Punk", 224, false, "retro", "grid", 8)
        ]
      },
      {
        id: "chill-late-night",
        name: "Chill Late Night",
        description: "Smooth R&B and down-tempo vocals after dark.",
        accent: "#4a2c6b",
        tracks: [
          makeEntry("c1", "Self Control", "Frank Ocean", 249, false, "mint", "horizon", 1),
          makeEntry("c2", "Location", "Khalid", 219, false, "sunset", "waves", 2),
          makeEntry("c3", "Best Part", "Daniel Caesar ft. H.E.R.", 209, false, "plum", "vinyl", 3),
          makeEntry("c4", "SLOW DANCING IN THE DARK", "Joji", 209, true, "midnight", "orbit", 4),
          makeEntry("c5", "Get You", "Daniel Caesar ft. Kali Uchis", 278, true, "cobalt", "prism", 5),
          makeEntry("c6", "L$D", "A$AP Rocky", 238, true, "synth", "grid", 6),
          makeEntry("c7", "Cyanide", "Daniel Caesar", 194, false, "amber", "waves", 7)
        ]
      },
      {
        id: "road-trip",
        name: "Road Trip Classics",
        description: "Windows-down singalongs for open highways.",
        accent: "#7a4d1e",
        tracks: [
          makeEntry("r1", "Mr. Brightside", "The Killers", 222, false, "retro", "horizon", 1),
          makeEntry("r2", "Dreams", "Fleetwood Mac", 257, false, "sunset", "vinyl", 2),
          makeEntry("r3", "Take On Me", "a-ha", 225, false, "cobalt", "grid", 3),
          makeEntry("r4", "September", "Earth, Wind & Fire", 215, false, "amber", "orbit", 4),
          makeEntry("r5", "Africa", "TOTO", 295, false, "mint", "waves", 5),
          makeEntry("r6", "Fast Car", "Tracy Chapman", 296, false, "slate", "prism", 6)
        ]
      },
      {
        id: "focus-instrumental",
        name: "Focus Instrumental",
        description: "Wordless scores and ambient electronics for deep work.",
        accent: "#1e5140",
        tracks: [
          makeEntry("f1", "Time", "Hans Zimmer", 275, false, "midnight", "orbit", 1),
          makeEntry("f2", "Avril 14th", "Aphex Twin", 125, false, "slate", "waves", 2),
          makeEntry("f3", "Experience", "Ludovico Einaudi", 315, false, "amber", "prism", 3),
          makeEntry("f4", "Feather", "Nujabes", 175, false, "mint", "vinyl", 4),
          makeEntry("f5", "Dayvan Cowboy", "Boards of Canada", 300, false, "retro", "horizon", 5),
          makeEntry("f6", "Comptine d'un autre été", "Yann Tiersen", 140, false, "plum", "grid", 6)
        ]
      }
    ];
  }

  // ============================================================
  // Application State
  // ============================================================
  const state = {
    playlists: buildInitialPlaylists(),
    activePlaylistId: "late-night-study",
    activeTab: "playlist", // "playlist" | "library" | "home" | "search"
    mode: "browse", // "browse" | "organize" | "reorder"
    searchQuery: "",
    globalSearchQuery: "",
    sortBy: "custom", // "custom" | "recent" | "title" | "artist"
    selectedIds: new Set(),
    reorderIds: [],
    reorderBeforeOrder: null,
    highlightIds: new Set(),
    pendingHighlightOnSheetClose: null,
    changeHistory: [],
    toast: null,
    toastTimerId: null,
    activeSheet: null, // null | { type, ... }
    shuffleOn: false,
    downloaded: true,
    player: {
      title: "Midnight City",
      artist: "M83",
      art: { palette: "synth", pattern: "horizon" },
      durationSec: 243,
      elapsedSec: 42,
      entryId: "e_1",
      isPlaying: false,
      liked: true
    }
  };

  // ============================================================
  // DOM References
  // ============================================================
  const el = {
    studyControlsBar: document.getElementById("study-controls-bar"),
    studyToggleBtn: document.getElementById("study-toggle-btn"),
    studyControlsBody: document.getElementById("study-controls-body"),
    studySwitcher: document.getElementById("study-playlist-switcher"),
    studyResetBtn: document.getElementById("study-reset-btn"),

    phoneScreen: document.getElementById("phone-screen"),
    playlistView: document.getElementById("view-playlist"),
    libraryView: document.getElementById("view-library"),
    homeView: document.getElementById("view-home"),
    searchView: document.getElementById("view-search"),

    playlistScroll: document.getElementById("playlist-scroll"),
    playlistStickyTop: document.getElementById("playlist-sticky-top"),
    topBarBrowse: document.getElementById("top-bar-browse"),
    topBarOrganize: document.getElementById("top-bar-organize"),
    topBarReorder: document.getElementById("top-bar-reorder"),
    playlistBackBtn: document.getElementById("playlist-back-btn"),
    stickyCollapsedTitle: document.getElementById("sticky-collapsed-title"),
    recentChangesBtn: document.getElementById("recent-changes-btn"),
    recentChangesBadge: document.getElementById("recent-changes-badge"),

    organizeSelectedCount: document.getElementById("organize-selected-count"),
    organizeSelectAllBtn: document.getElementById("organize-select-all-btn"),
    organizeClearBtn: document.getElementById("organize-clear-btn"),
    organizeDoneBtn: document.getElementById("organize-done-btn"),

    reorderHeaderTitle: document.getElementById("reorder-header-title"),
    reorderTopDoneBtn: document.getElementById("reorder-top-done-btn"),

    heroAmbientBg: document.getElementById("hero-ambient-bg"),
    playlistCoverMosaic: document.getElementById("playlist-cover-mosaic"),
    playlistTitle: document.getElementById("playlist-title"),
    playlistDescription: document.getElementById("playlist-description"),
    playlistStats: document.getElementById("playlist-stats"),
    shuffleToggleBtn: document.getElementById("shuffle-toggle-btn"),
    downloadToggleBtn: document.getElementById("download-toggle-btn"),
    enterOrganizeBtn: document.getElementById("enter-organize-btn"),
    playlistPlayBtn: document.getElementById("playlist-play-btn"),

    playlistToolsSticky: document.getElementById("playlist-tools-sticky"),
    searchInput: document.getElementById("playlist-search-input"),
    searchClearBtn: document.getElementById("playlist-search-clear"),
    sortPillBtn: document.getElementById("sort-pill-btn"),
    sortPillLabel: document.getElementById("sort-pill-label"),
    searchStatusStrip: document.getElementById("search-status-strip"),
    searchStatusText: document.getElementById("search-status-text"),
    searchStripClear: document.getElementById("search-strip-clear"),
    sortNoticeStrip: document.getElementById("sort-notice-strip"),
    sortNoticeText: document.getElementById("sort-notice-text"),
    switchCustomOrderBtn: document.getElementById("switch-custom-order-btn"),

    trackList: document.getElementById("track-list"),
    trackEmptyState: document.getElementById("track-empty-state"),
    trackEmptyTitle: document.getElementById("track-empty-title"),
    trackEmptySub: document.getElementById("track-empty-sub"),
    trackEmptyAction: document.getElementById("track-empty-action"),

    libraryRecentBtn: document.getElementById("library-recent-btn"),
    libraryRecentBadge: document.getElementById("library-recent-badge"),
    libraryPlaylistList: document.getElementById("library-playlist-list"),
    homePlaylistGrid: document.getElementById("home-playlist-grid"),
    homeMixCards: document.getElementById("home-mix-cards"),
    globalSearchInput: document.getElementById("global-search-input"),
    globalSearchClear: document.getElementById("global-search-clear"),
    globalSearchResults: document.getElementById("global-search-results"),

    toastRegion: document.getElementById("toast-region"),
    bottomChrome: document.getElementById("bottom-chrome"),
    bottomModeBrowse: document.getElementById("bottom-mode-browse"),
    organizeDock: document.getElementById("organize-dock"),
    organizeDockHint: document.getElementById("organize-dock-hint"),
    organizeQuickMove: document.getElementById("organize-quick-move"),
    dockMoveBtn: document.getElementById("dock-move-btn"),
    dockCopyBtn: document.getElementById("dock-copy-btn"),
    dockReorderBtn: document.getElementById("dock-reorder-btn"),
    dockRemoveBtn: document.getElementById("dock-remove-btn"),

    reorderBar: document.getElementById("reorder-bar"),
    reorderPosIndicator: document.getElementById("reorder-pos-indicator"),
    reorderBottomDoneBtn: document.getElementById("reorder-bottom-done-btn"),
    reorderTopBtn: document.getElementById("reorder-top-btn"),
    reorderUpBtn: document.getElementById("reorder-up-btn"),
    reorderDownBtn: document.getElementById("reorder-down-btn"),
    reorderBottomBtn: document.getElementById("reorder-bottom-btn"),

    miniPlayer: document.getElementById("mini-player"),
    miniPlayerArt: document.getElementById("mini-player-art"),
    miniPlayerTitle: document.getElementById("mini-player-title"),
    miniPlayerArtist: document.getElementById("mini-player-artist"),
    miniPlayerTime: document.getElementById("mini-player-time"),
    miniHeartBtn: document.getElementById("mini-heart-btn"),
    miniPlayBtn: document.getElementById("mini-play-btn"),
    miniProgressFill: document.getElementById("mini-progress-fill"),
    navTabs: Array.from(document.querySelectorAll(".nav-tab")),

    sheetOverlay: document.getElementById("sheet-overlay"),
    sheetBackdrop: document.getElementById("sheet-backdrop"),
    bottomSheet: document.getElementById("bottom-sheet"),
    sheetContent: document.getElementById("sheet-content"),
    dragLayer: document.getElementById("drag-layer")
  };

  // ============================================================
  // Utilities
  // ============================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function formatTotalDuration(tracks) {
    const totalSec = tracks.reduce((sum, t) => sum + t.durationSec, 0);
    const mins = Math.round(totalSec / 60);
    if (mins < 60) {
      return `${mins} min`;
    }
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs} hr ${rem} min` : `${hrs} hr`;
  }

  function getPlaylist(id) {
    return state.playlists.find((p) => p.id === id) || state.playlists[0];
  }

  function getActivePlaylist() {
    return getPlaylist(state.activePlaylistId);
  }

  function getSortLabel(sortBy) {
    switch (sortBy) {
      case "recent":
        return "Recently added";
      case "title":
        return "Title";
      case "artist":
        return "Artist";
      default:
        return "Custom order";
    }
  }

  function getSortedTracks(playlist) {
    const copy = playlist.tracks.slice();
    if (state.sortBy === "recent") {
      return copy.sort((a, b) => b.addedOrder - a.addedOrder);
    }
    if (state.sortBy === "title") {
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (state.sortBy === "artist") {
      return copy.sort((a, b) => a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title));
    }
    return copy;
  }

  function getVisibleTracks(playlist) {
    const sorted = getSortedTracks(playlist);
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (t) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)
    );
  }

  function getReversibleCount() {
    return state.changeHistory.filter((c) => !c.reversed).length;
  }

  function formatRelativeTime(ts) {
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 12) return "Just now";
    if (diffSec < 60) return `${diffSec}s ago`;
    const mins = Math.floor(diffSec / 60);
    return `${mins}m ago`;
  }

  function summarizeTrackNames(tracks) {
    if (tracks.length === 1) return `"${tracks[0].title}"`;
    return `${tracks.length} songs`;
  }

  function formatPosRange(positions1Based) {
    if (positions1Based.length === 1) return `#${positions1Based[0]}`;
    const sorted = positions1Based.slice().sort((a, b) => a - b);
    const contiguous = sorted.every((val, idx) => idx === 0 || val === sorted[idx - 1] + 1);
    if (contiguous) return `#${sorted[0]}–#${sorted[sorted.length - 1]}`;
    if (sorted.length <= 3) return sorted.map((p) => `#${p}`).join(", ");
    return `#${sorted[0]}, #${sorted[1]} +${sorted.length - 2} more`;
  }

  function triggerHighlights(entryIds) {
    state.highlightIds = new Set(entryIds);
    window.clearTimeout(triggerHighlights._timer);
    triggerHighlights._timer = window.setTimeout(() => {
      state.highlightIds.clear();
      document.querySelectorAll(".track-row.is-just-moved").forEach((row) => {
        row.classList.remove("is-just-moved");
      });
    }, 2400);
  }

  function syncToastOffset() {
    if (!el.bottomChrome || !el.phoneScreen) return;
    const h = el.bottomChrome.offsetHeight || 112;
    el.phoneScreen.style.setProperty("--bottom-chrome-height", `${h}px`);
  }

  // ============================================================
  // Toast Notifications (Strictly Non-Blocking)
  // ============================================================
  function dismissToast() {
    if (state.toastTimerId) {
      window.clearTimeout(state.toastTimerId);
      state.toastTimerId = null;
    }
    state.toast = null;
    renderToast();
  }

  function showToast({ message, changeId = null }) {
    if (state.toastTimerId) {
      window.clearTimeout(state.toastTimerId);
      state.toastTimerId = null;
    }
    state.toast = { message, changeId };
    renderToast();
    state.toastTimerId = window.setTimeout(() => {
      state.toast = null;
      renderToast();
    }, 6500);
  }

  function renderToast() {
    syncToastOffset();
    if (!state.toast) {
      el.toastRegion.innerHTML = "";
      return;
    }
    const { message, changeId } = state.toast;
    const canUndo =
      changeId !== null &&
      state.changeHistory.some((c) => c.id === changeId && !c.reversed);

    el.toastRegion.innerHTML = `
      <div class="toast-card" role="status">
        <span class="toast-msg">${escapeHtml(message)}</span>
        ${canUndo ? `<button type="button" class="toast-undo-btn" id="toast-undo-btn">Undo</button>` : ""}
        <button type="button" class="toast-close-btn" id="toast-close-btn" aria-label="Dismiss notification">&times;</button>
      </div>
    `;

    const closeBtn = document.getElementById("toast-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", dismissToast);

    const undoBtn = document.getElementById("toast-undo-btn");
    if (undoBtn && changeId !== null) {
      undoBtn.addEventListener("click", () => {
        reverseChange(changeId, { viaToast: true });
      });
    }
  }

  // ============================================================
  // Change History & Exact-Position Restoration
  // ============================================================
  function recordChange(entry) {
    const id = `chg_${nextChangeSeq++}`;
    const full = {
      id,
      timestamp: Date.now(),
      reversed: false,
      ...entry
    };
    state.changeHistory.unshift(full);
    return full;
  }

  function reverseChange(changeId, opts = {}) {
    const entry = state.changeHistory.find((c) => c.id === changeId);
    if (!entry || entry.reversed) return;

    const srcPlaylist = getPlaylist(entry.sourcePlaylistId);
    const highlighted = [];

    if (entry.type === "remove") {
      // Re-insert in ascending original index order so every song lands at its exact old spot
      const sortedItems = entry.items.slice().sort((a, b) => a.originalIndex - b.originalIndex);
      for (const item of sortedItems) {
        const insertIdx = Math.min(item.originalIndex, srcPlaylist.tracks.length);
        const restoredCopy = { ...item.track };
        srcPlaylist.tracks.splice(insertIdx, 0, restoredCopy);
        highlighted.push(restoredCopy.entryId);
      }
    } else if (entry.type === "move") {
      const destPlaylist = getPlaylist(entry.destPlaylistId);
      const createdIds = new Set(entry.createdEntryIds);
      destPlaylist.tracks = destPlaylist.tracks.filter((t) => !createdIds.has(t.entryId));

      const sortedItems = entry.items.slice().sort((a, b) => a.originalIndex - b.originalIndex);
      for (const item of sortedItems) {
        const insertIdx = Math.min(item.originalIndex, srcPlaylist.tracks.length);
        const restoredCopy = { ...item.track };
        srcPlaylist.tracks.splice(insertIdx, 0, restoredCopy);
        highlighted.push(restoredCopy.entryId);
      }
    } else if (entry.type === "copy") {
      const destPlaylist = getPlaylist(entry.destPlaylistId);
      const createdIds = new Set(entry.createdEntryIds);
      destPlaylist.tracks = destPlaylist.tracks.filter((t) => !createdIds.has(t.entryId));
    } else if (entry.type === "reorder") {
      // Restore each moved track to its original index cleanly
      const byId = new Map(srcPlaylist.tracks.map((t) => [t.entryId, t]));
      const movedIds = new Set(entry.movedItems.map((m) => m.entryId));
      const remaining = srcPlaylist.tracks.filter((t) => !movedIds.has(t.entryId));

      const sortedOld = entry.movedItems
        .slice()
        .sort((a, b) => a.oldIndex - b.oldIndex);

      for (const m of sortedOld) {
        const trackObj = byId.get(m.entryId);
        if (!trackObj) continue;
        const idx = Math.min(m.oldIndex, remaining.length);
        remaining.splice(idx, 0, trackObj);
        highlighted.push(trackObj.entryId);
      }
      srcPlaylist.tracks = remaining;
    }

    entry.reversed = true;

    // Exit edit modes if active so restored row is crisp in view
    if (state.mode !== "browse") {
      state.mode = "browse";
      state.selectedIds.clear();
      state.reorderIds = [];
      state.reorderBeforeOrder = null;
    }

    if (highlighted.length > 0 && state.activePlaylistId === entry.sourcePlaylistId) {
      state.sortBy = "custom";
      triggerHighlights(highlighted);
      if (state.activeSheet && state.activeSheet.type === "recent") {
        state.pendingHighlightOnSheetClose = {
          playlistId: entry.sourcePlaylistId,
          entryIds: highlighted.slice()
        };
      }
    }

    if (opts.viaToast) {
      dismissToast();
    }

    if (state.activeSheet && state.activeSheet.type === "recent") {
      renderSheetContent();
    } else if (opts.viaToast) {
      const restoredCount = highlighted.length;
      if (restoredCount === 1 && entry.items && entry.items[0]) {
        showToast({
          message: `Restored "${entry.items[0].track.title}" to #${entry.items[0].originalIndex + 1}`
        });
      } else if (entry.type === "copy") {
        showToast({ message: `Removed copied songs from ${getPlaylist(entry.destPlaylistId).name}` });
      } else {
        showToast({ message: `Restored original positions` });
      }
    }

    renderAll();

    // Scroll first restored item gently into view if viewing that playlist
    if (highlighted.length > 0 && state.activePlaylistId === entry.sourcePlaylistId && state.activeTab === "playlist") {
      scrollEntryIntoView(highlighted[0]);
    }
  }

  function scrollEntryIntoView(entryId, opts = {}) {
    window.requestAnimationFrame(() => {
      const container = el.playlistScroll;
      const row = el.trackList.querySelector(`.track-row[data-entry-id="${CSS.escape(entryId)}"]`);
      if (!container || !row) return;

      const containerRect = container.getBoundingClientRect();
      const rowRect = row.getBoundingClientRect();
      const toolsBottom = el.playlistToolsSticky
        ? el.playlistToolsSticky.getBoundingClientRect().bottom
        : el.playlistStickyTop.getBoundingClientRect().bottom;
      const safeTop = Math.max(containerRect.top + 106, toolsBottom + 6);
      const safeBottom = containerRect.bottom - 18;
      const behavior = opts.instant ? "auto" : "smooth";

      if (rowRect.top < safeTop) {
        container.scrollTo({
          top: Math.max(0, container.scrollTop - (safeTop - rowRect.top)),
          behavior
        });
      } else if (rowRect.bottom > safeBottom) {
        container.scrollTo({
          top: container.scrollTop + (rowRect.bottom - safeBottom),
          behavior
        });
      }
    });
  }

  // ============================================================
  // Playlist Editing Actions (Move, Copy, Remove, Reorder)
  // ============================================================
  function getPlaylistTracksByIds(playlist, entryIdsSet) {
    const result = [];
    playlist.tracks.forEach((track, idx) => {
      if (entryIdsSet.has(track.entryId)) {
        result.push({ track, originalIndex: idx });
      }
    });
    return result;
  }

  function executeMoveOrCopy(actionType, entryIds, destPlaylistId) {
    const srcPlaylist = getActivePlaylist();
    const destPlaylist = getPlaylist(destPlaylistId);
    const idSet = new Set(entryIds);
    const items = getPlaylistTracksByIds(srcPlaylist, idSet);
    if (items.length === 0) return;

    const startPos = destPlaylist.tracks.length + 1;
    const endPos = destPlaylist.tracks.length + items.length;
    const maxAdded = destPlaylist.tracks.reduce((m, t) => Math.max(m, t.addedOrder), 0);

    const createdEntryIds = [];
    items.forEach((item, offset) => {
      const clone = {
        ...item.track,
        entryId: `e_${nextEntrySeq++}`,
        addedOrder: maxAdded + offset + 1,
        art: { ...item.track.art }
      };
      destPlaylist.tracks.push(clone);
      createdEntryIds.push(clone.entryId);
    });

    if (actionType === "move") {
      srcPlaylist.tracks = srcPlaylist.tracks.filter((t) => !idSet.has(t.entryId));
    }

    const origPosLabel = formatPosRange(items.map((i) => i.originalIndex + 1));
    const destPosLabel = startPos === endPos ? `#${startPos}` : `#${startPos}–#${endPos}`;
    const names = items.map((i) => i.track.title);
    const summaryLabel =
      items.length === 1
        ? `"${names[0]}"`
        : `${items.length} songs (${names.slice(0, 2).join(", ")}${items.length > 2 ? ` +${items.length - 2}` : ""})`;

    const change = recordChange({
      type: actionType,
      sourcePlaylistId: srcPlaylist.id,
      destPlaylistId: destPlaylist.id,
      items: items.map((i) => ({ track: { ...i.track, art: { ...i.track.art } }, originalIndex: i.originalIndex })),
      createdEntryIds,
      title: `${actionType === "move" ? "Moved" : "Copied"} ${summaryLabel}`,
      detail:
        actionType === "move"
          ? `From ${srcPlaylist.name} (${origPosLabel}) → ${destPlaylist.name} (${destPosLabel})`
          : `From ${srcPlaylist.name} → ${destPlaylist.name} (${destPosLabel})`
    });

    closeSheet();
    if (state.mode === "organize") {
      state.mode = "browse";
      state.selectedIds.clear();
    }

    renderAll();
    const verb = actionType === "move" ? "Moved" : "Copied";
    const subject = summarizeTrackNames(items.map((i) => i.track));
    showToast({
      message: `${verb} ${subject} to ${destPlaylist.name}`,
      changeId: change.id
    });
  }

  function executeRemove(entryIds) {
    const playlist = getActivePlaylist();
    const idSet = new Set(entryIds);
    const items = getPlaylistTracksByIds(playlist, idSet);
    if (items.length === 0) return;

    playlist.tracks = playlist.tracks.filter((t) => !idSet.has(t.entryId));

    const origPosLabel = formatPosRange(items.map((i) => i.originalIndex + 1));
    const names = items.map((i) => i.track.title);
    const titleLabel =
      items.length === 1
        ? `Removed "${names[0]}"`
        : `Removed ${items.length} songs (${names.slice(0, 2).join(", ")}${items.length > 2 ? ` +${items.length - 2}` : ""})`;

    const change = recordChange({
      type: "remove",
      sourcePlaylistId: playlist.id,
      items: items.map((i) => ({ track: { ...i.track, art: { ...i.track.art } }, originalIndex: i.originalIndex })),
      title: titleLabel,
      detail: `Removed from ${playlist.name} (${origPosLabel})`
    });

    closeSheet();
    if (state.mode === "organize") {
      state.mode = "browse";
      state.selectedIds.clear();
    }

    renderAll();
    const subject = summarizeTrackNames(items.map((i) => i.track));
    showToast({
      message:
        items.length === 1
          ? `Removed ${subject} from #${items[0].originalIndex + 1}`
          : `Removed ${subject}`,
      changeId: change.id
    });
  }

  // ============================================================
  // Reorder Mode (Single & Multi-Song + Drag & Drop + Controls)
  // ============================================================
  function requestEnterReorder(entryIds) {
    closeSheet();
    dismissToast();

    if (state.sortBy !== "custom") {
      openSheet({
        type: "require-custom-sort",
        pendingReorderIds: entryIds
      });
      return;
    }

    startReorderMode(entryIds);
  }

  function startReorderMode(entryIds) {
    const playlist = getActivePlaylist();
    // Ensure ids follow current playlist order
    const idSet = new Set(entryIds);
    const orderedIds = playlist.tracks
      .filter((t) => idSet.has(t.entryId))
      .map((t) => t.entryId);

    if (orderedIds.length === 0) return;

    // Reordering operates over the full playlist so positions X of Y are always exact
    if (state.searchQuery.trim() !== "") {
      state.searchQuery = "";
      el.searchInput.value = "";
    }

    state.mode = "reorder";
    state.selectedIds.clear();
    state.reorderIds = orderedIds;
    state.reorderBeforeOrder = playlist.tracks.map((t) => t.entryId);

    renderAll();
    scrollEntryIntoView(orderedIds[0]);
  }

  function stepReorder(direction) {
    if (state.mode !== "reorder") return;
    const playlist = getActivePlaylist();
    const tracks = playlist.tracks;
    const idSet = new Set(state.reorderIds);
    let changed = false;

    if (direction === "up") {
      for (let i = 1; i < tracks.length; i++) {
        if (idSet.has(tracks[i].entryId) && !idSet.has(tracks[i - 1].entryId)) {
          const tmp = tracks[i - 1];
          tracks[i - 1] = tracks[i];
          tracks[i] = tmp;
          changed = true;
        }
      }
    } else if (direction === "down") {
      for (let i = tracks.length - 2; i >= 0; i--) {
        if (idSet.has(tracks[i].entryId) && !idSet.has(tracks[i + 1].entryId)) {
          const tmp = tracks[i + 1];
          tracks[i + 1] = tracks[i];
          tracks[i] = tmp;
          changed = true;
        }
      }
    } else if (direction === "top") {
      const moving = tracks.filter((t) => idSet.has(t.entryId));
      const rest = tracks.filter((t) => !idSet.has(t.entryId));
      const next = moving.concat(rest);
      changed = next.some((t, idx) => t.entryId !== tracks[idx].entryId);
      playlist.tracks = next;
    } else if (direction === "bottom") {
      const moving = tracks.filter((t) => idSet.has(t.entryId));
      const rest = tracks.filter((t) => !idSet.has(t.entryId));
      const next = rest.concat(moving);
      changed = next.some((t, idx) => t.entryId !== tracks[idx].entryId);
      playlist.tracks = next;
    }

    if (changed) {
      const activeInOrder = playlist.tracks
        .filter((t) => idSet.has(t.entryId))
        .map((t) => t.entryId);
      const focusEntryId =
        direction === "down" || direction === "bottom"
          ? activeInOrder[activeInOrder.length - 1]
          : activeInOrder[0];
      triggerHighlights(state.reorderIds);
      renderPlaylistView();
      renderReorderBar();
      if (focusEntryId) {
        scrollEntryIntoView(focusEntryId, { instant: true });
      }
    }
  }

  function finishReorderMode() {
    if (state.mode !== "reorder") return;
    const playlist = getActivePlaylist();
    const before = state.reorderBeforeOrder || [];
    const after = playlist.tracks.map((t) => t.entryId);

    const changed =
      before.length === after.length &&
      before.some((id, idx) => id !== after[idx]);

    const movedIds = state.reorderIds.slice();
    state.mode = "browse";
    state.reorderIds = [];
    state.reorderBeforeOrder = null;

    if (changed && movedIds.length > 0) {
      const movedSet = new Set(movedIds);
      const movedItems = [];
      before.forEach((id, oldIndex) => {
        if (movedSet.has(id)) {
          movedItems.push({ entryId: id, oldIndex });
        }
      });

      let toastMsg = "Order saved";
      let title = "";
      let detail = "";

      if (movedIds.length === 1) {
        const track = playlist.tracks.find((t) => t.entryId === movedIds[0]);
        const oldPos = before.indexOf(movedIds[0]) + 1;
        const newPos = after.indexOf(movedIds[0]) + 1;
        const trackTitle = track ? track.title : "track";
        title = `Reordered "${trackTitle}"`;
        detail = `In ${playlist.name}: #${oldPos} → #${newPos}`;
        toastMsg = `Order saved · "${trackTitle}" #${oldPos} → #${newPos}`;
      } else {
        const oldPositions = movedItems.map((m) => m.oldIndex + 1);
        const newPositions = movedIds.map((id) => after.indexOf(id) + 1);
        title = `Reordered ${movedIds.length} songs`;
        detail = `In ${playlist.name}: ${formatPosRange(oldPositions)} → ${formatPosRange(newPositions)}`;
        toastMsg = `Order saved · Moved ${movedIds.length} songs`;
      }

      const change = recordChange({
        type: "reorder",
        sourcePlaylistId: playlist.id,
        movedItems,
        title,
        detail
      });

      triggerHighlights(movedIds);
      renderAll();
      showToast({ message: toastMsg, changeId: change.id });
    } else {
      renderAll();
    }
  }

  // Pointer-based Drag and Drop on ≡ handles (works in Browse, Organize, and Reorder)
  let pendingDrag = null;
  let dragState = null;
  let suppressNextClickEntryId = null;

  function enterOrganizeWithTrack(entryId) {
    dismissToast();
    state.mode = "organize";
    state.selectedIds = new Set([entryId]);
    renderAll();
  }

  function startTrackDrag(e, entryId) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    if (state.sortBy !== "custom" || state.searchQuery.trim() !== "") return;
    e.preventDefault();
    e.stopPropagation();

    const handle = e.currentTarget;
    if (handle.setPointerCapture) {
      try {
        handle.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore if synthetic event
      }
    }

    pendingDrag = {
      pointerId: e.pointerId,
      entryId,
      handle,
      startY: e.clientY
    };

    window.addEventListener("pointermove", onDragPointerMove, { passive: false });
    window.addEventListener("pointerup", onDragPointerUp);
    window.addEventListener("pointercancel", onDragPointerUp);
  }

  function activateTrackDrag(pending, clientY) {
    const playlist = getActivePlaylist();
    let activeIds;

    if (state.mode === "reorder") {
      const currentSet = new Set(state.reorderIds);
      if (!currentSet.has(pending.entryId)) {
        state.reorderIds = [pending.entryId];
        el.trackList.querySelectorAll(".track-row").forEach((r) => {
          r.classList.toggle("is-reorder-target", r.dataset.entryId === pending.entryId);
        });
        renderReorderBar();
      }
      activeIds = new Set(state.reorderIds);
    } else if (state.mode === "organize" && state.selectedIds.has(pending.entryId) && state.selectedIds.size > 0) {
      activeIds = new Set(state.selectedIds);
    } else {
      activeIds = new Set([pending.entryId]);
    }

    const activeTracks = playlist.tracks.filter((t) => activeIds.has(t.entryId));
    const primaryTrack = activeTracks[0];
    if (!primaryTrack) return;

    const rowEls = Array.from(el.trackList.querySelectorAll(".track-row"));
    const rowMetrics = rowEls.map((row) => {
      const rect = row.getBoundingClientRect();
      return {
        entryId: row.dataset.entryId,
        top: rect.top,
        bottom: rect.bottom,
        mid: rect.top + rect.height / 2
      };
    });

    const ghost = document.createElement("div");
    ghost.className = "drag-ghost";
    ghost.innerHTML = `
      <div class="track-art">${getAlbumArtSvg(primaryTrack.art)}</div>
      <div class="track-main">
        <div class="track-title">${
          activeTracks.length > 1
            ? `Moving ${activeTracks.length} selected songs`
            : escapeHtml(primaryTrack.title)
        }</div>
        <div class="track-sub">
          <span class="track-artist">${
            activeTracks.length > 1
              ? escapeHtml(activeTracks.map((t) => t.title).slice(0, 2).join(", "))
              : escapeHtml(primaryTrack.artist)
          }</span>
        </div>
      </div>
    `;

    const indicator = document.createElement("div");
    indicator.className = "drop-indicator";
    el.dragLayer.innerHTML = "";
    el.dragLayer.appendChild(indicator);
    el.dragLayer.appendChild(ghost);

    // Dim dragging rows
    rowEls.forEach((r) => {
      if (activeIds.has(r.dataset.entryId)) {
        r.classList.add("is-dragging-source");
      }
    });

    dragState = {
      pointerId: pending.pointerId,
      activeIds,
      beforeOrder: playlist.tracks.map((t) => t.entryId),
      ghost,
      indicator,
      lastClientY: clientY,
      insertIndex: 0,
      rafScrollId: null,
      rowMetrics
    };

    updateDragPositions(clientY);
  }

  function refreshRowMetrics() {
    if (!dragState) return;
    const rowEls = Array.from(el.trackList.querySelectorAll(".track-row"));
    dragState.rowMetrics = rowEls.map((row) => {
      const rect = row.getBoundingClientRect();
      return {
        entryId: row.dataset.entryId,
        top: rect.top,
        bottom: rect.bottom,
        mid: rect.top + rect.height / 2
      };
    });
  }

  function updateDragPositions(clientY) {
    if (!dragState) return;
    dragState.lastClientY = clientY;
    refreshRowMetrics();

    const phoneRect = el.phoneScreen.getBoundingClientRect();
    const scrollRect = el.playlistScroll.getBoundingClientRect();
    const stickyTopBottom = el.playlistToolsSticky
      ? el.playlistToolsSticky.getBoundingClientRect().bottom
      : el.playlistStickyTop.getBoundingClientRect().bottom + 54;

    const ghostY = Math.max(
      scrollRect.top - phoneRect.top + 4,
      Math.min(clientY - phoneRect.top - 26, scrollRect.bottom - phoneRect.top - 58)
    );
    dragState.ghost.style.top = `${ghostY}px`;

    const rows = dragState.rowMetrics;
    let insertIdx = rows.length;
    let lineScreenY = rows.length > 0 ? rows[rows.length - 1].bottom : scrollRect.top + 80;

    for (let i = 0; i < rows.length; i++) {
      if (clientY < rows[i].mid) {
        insertIdx = i;
        lineScreenY = rows[i].top;
        break;
      }
    }

    dragState.insertIndex = insertIdx;
    const clampedLineTop = Math.max(
      Math.max(stickyTopBottom, scrollRect.top) - phoneRect.top,
      Math.min(lineScreenY - phoneRect.top, scrollRect.bottom - phoneRect.top - 4)
    );
    dragState.indicator.style.top = `${clampedLineTop}px`;

    // Auto-scroll near top or bottom edges
    const topEdge = Math.max(stickyTopBottom, scrollRect.top) + 34;
    const bottomEdge = scrollRect.bottom - 36;
    const canScrollUp = el.playlistScroll.scrollTop > 0;
    const canScrollDown =
      el.playlistScroll.scrollTop + el.playlistScroll.clientHeight < el.playlistScroll.scrollHeight - 1;
    if (((clientY < topEdge && canScrollUp) || (clientY > bottomEdge && canScrollDown)) && !dragState.rafScrollId) {
      const stepScroll = () => {
        if (!dragState) return;
        const y = dragState.lastClientY;
        const sRect = el.playlistScroll.getBoundingClientRect();
        const tEdge = (el.playlistToolsSticky
          ? el.playlistToolsSticky.getBoundingClientRect().bottom
          : el.playlistStickyTop.getBoundingClientRect().bottom + 54) + 34;
        const bEdge = sRect.bottom - 36;
        const upOk = el.playlistScroll.scrollTop > 0;
        const downOk =
          el.playlistScroll.scrollTop + el.playlistScroll.clientHeight < el.playlistScroll.scrollHeight - 1;
        if (y < tEdge && upOk) {
          el.playlistScroll.scrollTop -= 6;
          updateDragPositions(y);
          dragState.rafScrollId = window.requestAnimationFrame(stepScroll);
        } else if (y > bEdge && downOk) {
          el.playlistScroll.scrollTop += 6;
          updateDragPositions(y);
          dragState.rafScrollId = window.requestAnimationFrame(stepScroll);
        } else {
          dragState.rafScrollId = null;
        }
      };
      dragState.rafScrollId = window.requestAnimationFrame(stepScroll);
    }
  }

  function onDragPointerMove(e) {
    if (pendingDrag && !dragState) {
      if (Math.abs(e.clientY - pendingDrag.startY) < 4) return;
      e.preventDefault();
      const pending = pendingDrag;
      pendingDrag = null;
      activateTrackDrag(pending, e.clientY);
      return;
    }
    if (!dragState) return;
    e.preventDefault();
    updateDragPositions(e.clientY);
  }

  function onDragPointerUp() {
    window.removeEventListener("pointermove", onDragPointerMove);
    window.removeEventListener("pointerup", onDragPointerUp);
    window.removeEventListener("pointercancel", onDragPointerUp);

    if (pendingDrag && !dragState) {
      pendingDrag = null;
      return;
    }
    if (!dragState) return;

    if (dragState.rafScrollId) {
      window.cancelAnimationFrame(dragState.rafScrollId);
    }

    const { activeIds, beforeOrder, insertIndex } = dragState;
    dragState = null;
    pendingDrag = null;
    el.dragLayer.innerHTML = "";

    const playlist = getActivePlaylist();
    const tracks = playlist.tracks;
    const nonMovingBefore = tracks
      .slice(0, insertIndex)
      .filter((t) => !activeIds.has(t.entryId)).length;
    const moving = tracks.filter((t) => activeIds.has(t.entryId));
    const remaining = tracks.filter((t) => !activeIds.has(t.entryId));
    remaining.splice(nonMovingBefore, 0, ...moving);

    const changed = remaining.some((t, idx) => t.entryId !== tracks[idx].entryId);
    playlist.tracks = remaining;

    if (changed) {
      const movedIds = moving.map((t) => t.entryId);
      triggerHighlights(movedIds);

      if (state.mode !== "reorder") {
        // Direct drag in Browse or Organize mode immediately commits Undo + Recent Changes
        const after = remaining.map((t) => t.entryId);
        const movedItems = [];
        beforeOrder.forEach((id, oldIndex) => {
          if (activeIds.has(id)) {
            movedItems.push({ entryId: id, oldIndex });
          }
        });

        let title = "";
        let detail = "";
        let toastMsg = "";
        if (movedIds.length === 1) {
          const track = remaining.find((t) => t.entryId === movedIds[0]);
          const oldPos = beforeOrder.indexOf(movedIds[0]) + 1;
          const newPos = after.indexOf(movedIds[0]) + 1;
          const trackTitle = track ? track.title : "track";
          title = `Reordered "${trackTitle}"`;
          detail = `In ${playlist.name}: #${oldPos} → #${newPos}`;
          toastMsg = `Moved "${trackTitle}" #${oldPos} → #${newPos}`;
        } else {
          const oldPositions = movedItems.map((m) => m.oldIndex + 1);
          const newPositions = movedIds.map((id) => after.indexOf(id) + 1);
          title = `Reordered ${movedIds.length} songs`;
          detail = `In ${playlist.name}: ${formatPosRange(oldPositions)} → ${formatPosRange(newPositions)}`;
          toastMsg = `Moved ${movedIds.length} songs`;
        }

        const change = recordChange({
          type: "reorder",
          sourcePlaylistId: playlist.id,
          movedItems,
          title,
          detail
        });

        renderAll();
        showToast({ message: toastMsg, changeId: change.id });
        return;
      }
    }

    renderPlaylistView();
    if (state.mode === "reorder") renderReorderBar();
  }

  // ============================================================
  // Bottom Sheets / Modals
  // ============================================================
  function openSheet(sheetConfig) {
    // Always dismiss any lingering toast so nothing floats behind dimmed modals
    dismissToast();
    state.activeSheet = sheetConfig;
    el.sheetOverlay.hidden = false;
    el.sheetOverlay.setAttribute("aria-hidden", "false");
    renderSheetContent();
  }

  function closeSheet() {
    if (!state.activeSheet) return;
    state.activeSheet = null;
    el.sheetOverlay.hidden = true;
    el.sheetOverlay.setAttribute("aria-hidden", "true");
    el.sheetContent.innerHTML = "";

    if (state.pendingHighlightOnSheetClose) {
      const pending = state.pendingHighlightOnSheetClose;
      state.pendingHighlightOnSheetClose = null;
      if (state.activePlaylistId === pending.playlistId && state.activeTab === "playlist") {
        triggerHighlights(pending.entryIds);
        renderPlaylistView();
        scrollEntryIntoView(pending.entryIds[0]);
      }
    }
  }

  function renderSheetContent() {
    const cfg = state.activeSheet;
    if (!cfg) return;

    if (cfg.type === "track-menu") {
      const playlist = getActivePlaylist();
      const posIdx = playlist.tracks.findIndex((t) => t.entryId === cfg.entryId);
      const track = playlist.tracks[posIdx];
      if (!track) {
        closeSheet();
        return;
      }
      el.sheetContent.innerHTML = `
        <div class="menu-track-preview">
          <div class="menu-track-art">${getAlbumArtSvg(track.art)}</div>
          <div class="menu-track-meta">
            <div class="menu-track-title" id="sheet-title">${escapeHtml(track.title)}</div>
            <div class="menu-track-sub">${escapeHtml(track.artist)} &bull; Position #${posIdx + 1}</div>
          </div>
          <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close menu">&times;</button>
        </div>
        <div class="sheet-action-list">
          <button type="button" class="sheet-action-item" data-menu-action="move">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h3.59a2.5 2.5 0 0 1 1.77.73l1.41 1.42c.19.19.44.3.71.3H17.5A2.5 2.5 0 0 1 20 8v2.5a.9.9 0 0 1-1.8 0V8a.7.7 0 0 0-.7-.7h-3.52a2.5 2.5 0 0 1-1.77-.73L10.8 5.15a.7.7 0 0 0-.5-.2H6.5a.7.7 0 0 0-.7.7v11.85a.7.7 0 0 0 .7.7h4.5a.9.9 0 1 1 0 1.8H6.5A2.5 2.5 0 0 1 4 17.5v-12Zm12.7 7.2a.9.9 0 0 1 1.27 0l3.1 3.1a.9.9 0 0 1 0 1.27l-3.1 3.1a.9.9 0 1 1-1.27-1.27l1.56-1.57H13.5a.9.9 0 1 1 0-1.8h4.76l-1.56-1.56a.9.9 0 0 1 0-1.27Z" />
            </svg>
            <span>Move to playlist</span>
          </button>
          <button type="button" class="sheet-action-item" data-menu-action="copy">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M8.5 3A2.5 2.5 0 0 0 6 5.5v10A2.5 2.5 0 0 0 8.5 18h8a2.5 2.5 0 0 0 2.5-2.5v-10A2.5 2.5 0 0 0 16.5 3h-8Zm-.7 2.5a.7.7 0 0 1 .7-.7h8a.7.7 0 0 1 .7.7v10a.7.7 0 0 1-.7.7h-8a.7.7 0 0 1-.7-.7v-10ZM3.9 7.8a.9.9 0 0 0-1.8 0V19a3 3 0 0 0 3 3h9.2a.9.9 0 1 0 0-1.8H5.1A1.2 1.2 0 0 1 3.9 19V7.8Z" />
            </svg>
            <span>Copy to playlist</span>
          </button>
          <button type="button" class="sheet-action-item" data-menu-action="reorder">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M7.64 3.36a.9.9 0 0 1 1.27 0l3 3a.9.9 0 1 1-1.27 1.28L9.18 6.17V16.5a.9.9 0 1 1-1.8 0V6.17L5.91 7.64a.9.9 0 0 1-1.27-1.28l3-3Zm8.72 17.28a.9.9 0 0 1-1.27 0l-3-3a.9.9 0 1 1 1.27-1.28l1.46 1.47V7.5a.9.9 0 1 1 1.8 0v10.33l1.47-1.47a.9.9 0 1 1 1.27 1.28l-3 3Z" />
            </svg>
            <span>Reorder in playlist</span>
          </button>
          <div class="sheet-divider"></div>
          <button type="button" class="sheet-action-item danger" data-menu-action="remove">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M9.5 3a1.5 1.5 0 0 0-1.42 1.03L7.76 5H4.5a.9.9 0 0 0 0 1.8h1.1l.98 11.75A2.5 2.5 0 0 0 9.07 21h5.86a2.5 2.5 0 0 0 2.49-2.45l.98-11.75h1.1a.9.9 0 1 0 0-1.8h-3.26l-.32-.97A1.5 1.5 0 0 0 14.5 3h-5Zm-2.1 3.8h9.2l-.96 11.6a.7.7 0 0 1-.7.65H9.07a.7.7 0 0 1-.7-.65L7.4 6.8Z" />
            </svg>
            <span>Remove from playlist</span>
          </button>
        </div>
      `;

      bindSheetCloseBtn();
      el.sheetContent.querySelectorAll("[data-menu-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const action = btn.dataset.menuAction;
          if (action === "move" || action === "copy") {
            openSheet({
              type: "dest-picker",
              actionType: action,
              entryIds: [track.entryId],
              pickerQuery: ""
            });
          } else if (action === "reorder") {
            requestEnterReorder([track.entryId]);
          } else if (action === "remove") {
            executeRemove([track.entryId]);
          }
        });
      });
      return;
    }

    if (cfg.type === "dest-picker") {
      const srcPlaylist = getActivePlaylist();
      const selectedItems = getPlaylistTracksByIds(srcPlaylist, new Set(cfg.entryIds));
      const actionLabel = cfg.actionType === "move" ? "Move to playlist" : "Copy to playlist";
      const verbWord = cfg.actionType === "move" ? "Moving" : "Copying";
      const q = (cfg.pickerQuery || "").trim().toLowerCase();

      const otherPlaylists = state.playlists.filter(
        (p) => p.id !== srcPlaylist.id && (!q || p.name.toLowerCase().includes(q))
      );

      const scopeListHtml = selectedItems
        .map(
          ({ track, originalIndex }) => `
            <div class="scope-track-chip">
              <div class="scope-track-thumb">${getAlbumArtSvg(track.art)}</div>
              <div class="scope-track-text">
                <strong>${escapeHtml(track.title)}</strong>
                <span> &mdash; ${escapeHtml(track.artist)} (#${originalIndex + 1})</span>
              </div>
            </div>
          `
        )
        .join("");

      const destRowsHtml = otherPlaylists
        .map((pl) => {
          const startPos = pl.tracks.length + 1;
          const endPos = pl.tracks.length + selectedItems.length;
          const posPreview =
            startPos === endPos
              ? `Will append at position #${startPos}`
              : `Will append at positions #${startPos}–#${endPos}`;

          return `
            <button type="button" class="dest-playlist-row" data-dest-id="${escapeHtml(pl.id)}">
              <div class="dest-art">${renderMosaicHtml(pl.tracks, pl.accent)}</div>
              <div class="dest-info">
                <div class="dest-name">${escapeHtml(pl.name)}</div>
                <div class="dest-meta">${pl.tracks.length} ${pl.tracks.length === 1 ? "song" : "songs"}</div>
                <div class="dest-pos-preview">${posPreview}</div>
              </div>
              <span class="dest-cta-pill">${cfg.actionType === "move" ? "Move" : "Copy"}</span>
            </button>
          `;
        })
        .join("");

      el.sheetContent.innerHTML = `
        <div class="sheet-header">
          <h2 class="sheet-title" id="sheet-title">${actionLabel}</h2>
          <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close">&times;</button>
        </div>

        <div class="selected-scope-box">
          <div class="scope-heading">${verbWord} ${selectedItems.length} ${selectedItems.length === 1 ? "song" : "songs"}</div>
          <div class="scope-tracks">${scopeListHtml}</div>
        </div>

        <div class="search-input-wrap picker-search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path fill="currentColor" d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.816c0-5.14-4.226-9.28-9.407-9.28Zm-7.407 9.279c0-4.006 3.302-7.279 7.407-7.279s7.407 3.273 7.407 7.279-3.302 7.279-7.407 7.279-7.407-3.273-7.407-7.279Z" />
          </svg>
          <input
            type="text"
            id="picker-search-input"
            class="playlist-search-input"
            placeholder="Search playlists"
            value="${escapeHtml(cfg.pickerQuery || "")}"
            autocomplete="off"
            aria-label="Search playlists"
          />
          <button type="button" id="picker-search-clear" class="search-clear-btn" ${q ? "" : "hidden"}>&times;</button>
        </div>

        <div class="dest-playlist-list" id="dest-playlist-list">
          ${
            otherPlaylists.length > 0
              ? destRowsHtml
              : `<div class="empty-state"><p class="empty-title">No matching playlists</p><p class="empty-subtitle">Try another playlist name.</p></div>`
          }
        </div>
      `;

      bindSheetCloseBtn();
      bindDestPickerEvents();
      return;
    }

    if (cfg.type === "sort-picker") {
      const options = [
        { id: "custom", label: "Custom order", sub: "Shows track numbers and supports reordering" },
        { id: "recent", label: "Recently added", sub: "Newest additions shown first" },
        { id: "title", label: "Title", sub: "Alphabetical by song title" },
        { id: "artist", label: "Artist", sub: "Alphabetical by artist name" }
      ];

      el.sheetContent.innerHTML = `
        <div class="sheet-header">
          <h2 class="sheet-title" id="sheet-title">Sort playlist by</h2>
          <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close">&times;</button>
        </div>
        <div class="sheet-action-list">
          ${options
            .map(
              (opt) => `
                <button type="button" class="sort-option-row ${state.sortBy === opt.id ? "is-active" : ""}" data-sort-id="${opt.id}">
                  <div>
                    <div class="sort-option-label">${opt.label}</div>
                    <div class="sort-option-sub">${opt.sub}</div>
                  </div>
                  ${
                    state.sortBy === opt.id
                      ? `<svg viewBox="0 0 24 24" width="20" height="20" style="color:var(--sp-green-bright)" aria-hidden="true"><path fill="currentColor" d="M9.55 17.65a.9.9 0 0 1-1.27 0L3.9 13.27a.9.9 0 1 1 1.27-1.27l3.74 3.74 9.92-9.92a.9.9 0 1 1 1.27 1.27L9.55 17.65Z"/></svg>`
                      : ""
                  }
                </button>
              `
            )
            .join("")}
        </div>
      `;

      bindSheetCloseBtn();
      el.sheetContent.querySelectorAll("[data-sort-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.sortBy = btn.dataset.sortId;
          closeSheet();
          renderPlaylistView();
        });
      });
      return;
    }

    if (cfg.type === "require-custom-sort") {
      const sortName = getSortLabel(state.sortBy);
      el.sheetContent.innerHTML = `
        <div class="sheet-header">
          <h2 class="sheet-title" id="sheet-title">Switch to Custom order?</h2>
          <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close">&times;</button>
        </div>
        <p class="confirm-copy">
          Your playlist is currently sorted by <strong>${escapeHtml(sortName)}</strong>. Reordering tracks requires switching back to <strong>Custom order</strong>.
        </p>
        <div class="confirm-actions">
          <button type="button" class="btn-secondary" id="cancel-custom-sort-btn">Cancel</button>
          <button type="button" class="btn-primary-green" id="confirm-custom-sort-btn">Switch &amp; Reorder</button>
        </div>
      `;

      bindSheetCloseBtn();
      document.getElementById("cancel-custom-sort-btn").addEventListener("click", closeSheet);
      document.getElementById("confirm-custom-sort-btn").addEventListener("click", () => {
        const ids = cfg.pendingReorderIds.slice();
        state.sortBy = "custom";
        closeSheet();
        startReorderMode(ids);
      });
      return;
    }

    if (cfg.type === "bulk-remove-confirm") {
      const playlist = getActivePlaylist();
      const items = getPlaylistTracksByIds(playlist, new Set(cfg.entryIds));
      el.sheetContent.innerHTML = `
        <div class="sheet-header">
          <h2 class="sheet-title" id="sheet-title">Remove ${items.length} songs?</h2>
          <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close">&times;</button>
        </div>
        <p class="confirm-copy">
          These songs will be removed from <strong>${escapeHtml(playlist.name)}</strong>. You can restore them anytime from Undo or Recent Changes.
        </p>
        <div class="confirm-track-list">
          ${items
            .map(
              ({ track, originalIndex }) => `
                <div class="confirm-track-item">
                  <div class="scope-track-thumb">${getAlbumArtSvg(track.art)}</div>
                  <div class="scope-track-text">
                    <strong>${escapeHtml(track.title)}</strong>
                    <span> &mdash; ${escapeHtml(track.artist)} (#${originalIndex + 1})</span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
        <div class="confirm-actions">
          <button type="button" class="btn-secondary" id="cancel-bulk-remove-btn">Cancel</button>
          <button type="button" class="btn-danger" id="confirm-bulk-remove-btn">Remove ${items.length} songs</button>
        </div>
      `;

      bindSheetCloseBtn();
      document.getElementById("cancel-bulk-remove-btn").addEventListener("click", closeSheet);
      document.getElementById("confirm-bulk-remove-btn").addEventListener("click", () => {
        executeRemove(cfg.entryIds);
      });
      return;
    }

    if (cfg.type === "recent") {
      const revCount = getReversibleCount();
      const subText =
        state.changeHistory.length === 0
          ? "Edits you make (Move, Copy, Reorder, Remove) appear here with exact positions."
          : revCount === 0
          ? "All recorded changes have been reversed."
          : `${revCount} reversible ${revCount === 1 ? "edit" : "edits"} ready to restore to exact positions.`;

      const itemsHtml =
        state.changeHistory.length === 0
          ? `<div class="empty-state"><p class="empty-title">No recent changes yet</p><p class="empty-subtitle">Try organizing, reordering, moving, or removing tracks.</p></div>`
          : state.changeHistory
              .map(
                (chg) => `
                  <article class="recent-card ${chg.reversed ? "is-reversed" : ""}">
                    <div class="recent-card-main">
                      <div class="recent-card-top">
                        <span class="recent-type-pill ${chg.type}">${chg.type}</span>
                        <span class="recent-time">${formatRelativeTime(chg.timestamp)}</span>
                      </div>
                      <div class="recent-card-title">${escapeHtml(chg.title)}</div>
                      <div class="recent-card-detail">${escapeHtml(chg.detail)}</div>
                    </div>
                    ${
                      chg.reversed
                        ? `<span class="reversed-badge">&#10003; Reversed</span>`
                        : `<button type="button" class="restore-btn" data-restore-id="${chg.id}">${
                            chg.type === "copy" ? "Reverse" : "Restore"
                          }</button>`
                    }
                  </article>
                `
              )
              .join("");

      el.sheetContent.innerHTML = `
        <div class="sheet-header">
          <h2 class="sheet-title" id="sheet-title">Recent Changes</h2>
          <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close">&times;</button>
        </div>
        <p class="recent-sub">${escapeHtml(subText)}</p>
        <div class="recent-list">${itemsHtml}</div>
      `;

      bindSheetCloseBtn();
      el.sheetContent.querySelectorAll("[data-restore-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          reverseChange(btn.dataset.restoreId, { viaToast: false });
        });
      });
    }
  }

  function bindSheetCloseBtn() {
    const closeBtn = document.getElementById("sheet-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeSheet);
  }

  function bindDestPickerEvents() {
    const input = document.getElementById("picker-search-input");
    const clearBtn = document.getElementById("picker-search-clear");
    if (input) {
      input.addEventListener("input", () => {
        if (!state.activeSheet || state.activeSheet.type !== "dest-picker") return;
        state.activeSheet.pickerQuery = input.value;
        updateDestPickerListOnly();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (!state.activeSheet || state.activeSheet.type !== "dest-picker") return;
        state.activeSheet.pickerQuery = "";
        if (input) {
          input.value = "";
          input.focus();
        }
        updateDestPickerListOnly();
      });
    }
    bindDestRowClicks();
  }

  function updateDestPickerListOnly() {
    const cfg = state.activeSheet;
    if (!cfg || cfg.type !== "dest-picker") return;
    const srcPlaylist = getActivePlaylist();
    const listEl = document.getElementById("dest-playlist-list");
    const clearBtn = document.getElementById("picker-search-clear");
    if (!listEl) return;

    const q = (cfg.pickerQuery || "").trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = q.length === 0;

    const selectedCount = cfg.entryIds.length;
    const matches = state.playlists.filter(
      (p) => p.id !== srcPlaylist.id && (!q || p.name.toLowerCase().includes(q))
    );

    listEl.innerHTML =
      matches.length > 0
        ? matches
            .map((pl) => {
              const startPos = pl.tracks.length + 1;
              const endPos = pl.tracks.length + selectedCount;
              const posPreview =
                startPos === endPos
                  ? `Will append at position #${startPos}`
                  : `Will append at positions #${startPos}–#${endPos}`;
              return `
                <button type="button" class="dest-playlist-row" data-dest-id="${escapeHtml(pl.id)}">
                  <div class="dest-art">${renderMosaicHtml(pl.tracks, pl.accent)}</div>
                  <div class="dest-info">
                    <div class="dest-name">${escapeHtml(pl.name)}</div>
                    <div class="dest-meta">${pl.tracks.length} ${pl.tracks.length === 1 ? "song" : "songs"}</div>
                    <div class="dest-pos-preview">${posPreview}</div>
                  </div>
                  <span class="dest-cta-pill">${cfg.actionType === "move" ? "Move" : "Copy"}</span>
                </button>
              `;
            })
            .join("")
        : `<div class="empty-state"><p class="empty-title">No matching playlists</p><p class="empty-subtitle">Try another playlist name.</p></div>`;

    bindDestRowClicks();
  }

  function bindDestRowClicks() {
    const cfg = state.activeSheet;
    if (!cfg || cfg.type !== "dest-picker") return;
    el.sheetContent.querySelectorAll("[data-dest-id]").forEach((row) => {
      row.addEventListener("click", () => {
        executeMoveOrCopy(cfg.actionType, cfg.entryIds, row.dataset.destId);
      });
    });
  }

  // ============================================================
  // Rendering Views & Chrome
  // ============================================================
  function renderStudyControls() {
    el.studySwitcher.innerHTML = state.playlists
      .map(
        (pl) => `
          <button
            type="button"
            class="study-pl-btn ${pl.id === state.activePlaylistId && state.activeTab === "playlist" ? "is-active" : ""}"
            data-study-pl="${escapeHtml(pl.id)}"
          >
            ${escapeHtml(pl.name)} (${pl.tracks.length})
          </button>
        `
      )
      .join("");

    el.studySwitcher.querySelectorAll("[data-study-pl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchToPlaylist(btn.dataset.studyPl);
      });
    });
  }

  function renderTopHeaderMode(playlist) {
    const isOrganize = state.mode === "organize";
    const isReorder = state.mode === "reorder";

    el.topBarBrowse.hidden = isOrganize || isReorder;
    el.topBarOrganize.hidden = !isOrganize;
    el.topBarReorder.hidden = !isReorder;
    el.playlistStickyTop.classList.toggle("is-mode-active", isOrganize || isReorder);

    const revCount = getReversibleCount();
    [el.recentChangesBadge, el.libraryRecentBadge].forEach((badge) => {
      badge.textContent = String(revCount);
      badge.classList.toggle("has-changes", revCount > 0);
    });

    if (isOrganize) {
      const visible = getVisibleTracks(playlist);
      const selCount = state.selectedIds.size;
      const allVisibleSelected =
        visible.length > 0 && visible.every((t) => state.selectedIds.has(t.entryId));
      el.organizeSelectedCount.textContent = `${selCount} selected`;
      el.organizeSelectAllBtn.textContent = allVisibleSelected ? "Deselect All" : "Select All";
      el.organizeClearBtn.hidden = selCount === 0;
    }

    if (isReorder) {
      const count = state.reorderIds.length;
      el.reorderHeaderTitle.textContent =
        count === 1 ? "Reorder 1 track" : `Reorder ${count} tracks`;
    }
  }

  function renderPlaylistView() {
    const playlist = getActivePlaylist();
    el.phoneScreen.style.setProperty("--playlist-accent", playlist.accent);

    // Header & Hero
    el.playlistTitle.textContent = playlist.name;
    el.stickyCollapsedTitle.textContent = playlist.name;
    el.playlistDescription.textContent = playlist.description;
    el.playlistStats.textContent = `${playlist.tracks.length} ${
      playlist.tracks.length === 1 ? "song" : "songs"
    }, ${formatTotalDuration(playlist.tracks)}`;

    el.playlistCoverMosaic.className =
      playlist.tracks.length < 4
        ? "playlist-cover-mosaic single-art"
        : "playlist-cover-mosaic";
    el.playlistCoverMosaic.innerHTML = renderMosaicHtml(playlist.tracks, playlist.accent);

    renderTopHeaderMode(playlist);

    // Action row state
    el.shuffleToggleBtn.classList.toggle("is-on", state.shuffleOn);
    el.shuffleToggleBtn.setAttribute("aria-pressed", String(state.shuffleOn));
    el.downloadToggleBtn.classList.toggle("is-on", state.downloaded);
    el.downloadToggleBtn.setAttribute("aria-pressed", String(state.downloaded));

    const playingFromHere =
      state.player.isPlaying &&
      playlist.tracks.some((t) => t.entryId === state.player.entryId);
    el.playlistPlayBtn.querySelector(".icon-play").toggleAttribute("hidden", playingFromHere);
    el.playlistPlayBtn.querySelector(".icon-pause").toggleAttribute("hidden", !playingFromHere);
    el.playlistPlayBtn.classList.toggle("is-playing", playingFromHere);
    el.enterOrganizeBtn.hidden = state.mode !== "browse";

    // Search & Sort Controls
    const q = state.searchQuery.trim();
    el.searchClearBtn.hidden = state.searchQuery.length === 0;
    el.sortPillLabel.textContent = getSortLabel(state.sortBy);
    el.sortPillBtn.classList.toggle("is-non-custom", state.sortBy !== "custom");

    const visibleTracks = getVisibleTracks(playlist);
    if (q.length > 0) {
      el.searchStatusStrip.hidden = false;
      el.searchStatusText.textContent = `Showing ${visibleTracks.length} of ${playlist.tracks.length} ${
        playlist.tracks.length === 1 ? "song" : "songs"
      }`;
    } else {
      el.searchStatusStrip.hidden = true;
    }

    if (state.sortBy !== "custom") {
      el.sortNoticeStrip.hidden = false;
      el.sortNoticeText.textContent = `Sorted by ${getSortLabel(state.sortBy)} · Reorder needs Custom order`;
    } else {
      el.sortNoticeStrip.hidden = true;
    }

    // Track Rows
    const indexByEntryId = new Map(playlist.tracks.map((t, i) => [t.entryId, i + 1]));
    const reorderSet = new Set(state.reorderIds);

    if (visibleTracks.length === 0) {
      el.trackList.innerHTML = "";
      el.trackEmptyState.hidden = false;
      if (playlist.tracks.length === 0) {
        el.trackEmptyTitle.textContent = "This playlist is empty";
        el.trackEmptySub.textContent = "Open Recent Changes to restore moved or removed songs.";
        el.trackEmptyAction.textContent = "Open Recent Changes";
      } else {
        el.trackEmptyTitle.textContent = `No songs match "${q}"`;
        el.trackEmptySub.textContent = "Try searching for another title or artist.";
        el.trackEmptyAction.textContent = "Clear search";
      }
      return;
    }

    const canDirectDrag = state.sortBy === "custom" && q.length === 0;
    const dragHandleSvg = `
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M4 7.5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1Zm0 4.5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1Zm0 4.5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1Z" />
      </svg>
    `;
    const checkCircleIconSvg = `
      <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
        <path fill="currentColor" d="M6.3 11.4 3.2 8.3l1.1-1.1 2 2 5.4-5.4 1.1 1.1-6.5 6.5Z"/>
      </svg>
    `;

    el.trackEmptyState.hidden = true;
    el.trackList.innerHTML = visibleTracks
      .map((track) => {
        const isSelected = state.selectedIds.has(track.entryId);
        const isReorderTarget = state.mode === "reorder" && reorderSet.has(track.entryId);
        const isJustMoved = state.highlightIds.has(track.entryId);
        const isPlayingRow = state.player.entryId === track.entryId;
        const customPos = indexByEntryId.get(track.entryId);

        let leadingHtml = "";
        if (state.mode === "organize") {
          leadingHtml = `
            <span class="track-checkbox ${isSelected ? "is-checked" : ""}" aria-hidden="true">
              ${isSelected ? checkCircleIconSvg : ""}
            </span>
          `;
        } else {
          const coreLeading =
            isPlayingRow && state.player.isPlaying
              ? `<span class="eq-bars" aria-label="Now playing"><span></span><span></span><span></span></span>`
              : state.sortBy === "custom"
              ? `<span class="track-num">${customPos}</span>`
              : `<span class="track-num">&bull;</span>`;

          leadingHtml =
            state.mode === "browse"
              ? `${coreLeading}<span class="track-leading-hover-check" aria-hidden="true">${checkCircleIconSvg}</span>`
              : coreLeading;
        }

        let rightControlHtml = "";
        if (state.mode === "browse") {
          rightControlHtml = `
            <button type="button" class="track-quick-move-btn" data-quick-move-id="${track.entryId}" title="Move to playlist" aria-label="Quick move ${escapeHtml(track.title)}">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="currentColor" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h3.59a2.5 2.5 0 0 1 1.77.73l1.41 1.42c.19.19.44.3.71.3H17.5A2.5 2.5 0 0 1 20 8v2.5a.9.9 0 0 1-1.8 0V8a.7.7 0 0 0-.7-.7h-3.52a2.5 2.5 0 0 1-1.77-.73L10.8 5.15a.7.7 0 0 0-.5-.2H6.5a.7.7 0 0 0-.7.7v11.85a.7.7 0 0 0 .7.7h4.5a.9.9 0 1 1 0 1.8H6.5A2.5 2.5 0 0 1 4 17.5v-12Zm12.7 7.2a.9.9 0 0 1 1.27 0l3.1 3.1a.9.9 0 0 1 0 1.27l-3.1 3.1a.9.9 0 1 1-1.27-1.27l1.56-1.57H13.5a.9.9 0 1 1 0-1.8h4.76l-1.56-1.56a.9.9 0 0 1 0-1.27Z" />
              </svg>
            </button>
            ${
              canDirectDrag
                ? `<button type="button" class="drag-handle compact" data-drag-id="${track.entryId}" title="Drag to reorder" aria-label="Drag to reorder ${escapeHtml(track.title)}">${dragHandleSvg}</button>`
                : ""
            }
            <button type="button" class="track-more-btn" data-more-id="${track.entryId}" aria-label="More options for ${escapeHtml(track.title)}">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="5" cy="12" r="1.8" fill="currentColor" />
                <circle cx="12" cy="12" r="1.8" fill="currentColor" />
                <circle cx="19" cy="12" r="1.8" fill="currentColor" />
              </svg>
            </button>
          `;
        } else if (state.mode === "organize") {
          rightControlHtml = canDirectDrag
            ? `<button type="button" class="drag-handle compact" data-drag-id="${track.entryId}" title="Drag to reorder" aria-label="Drag to reorder ${escapeHtml(track.title)}">${dragHandleSvg}</button>`
            : "";
        } else if (state.mode === "reorder") {
          rightControlHtml = `
            <button type="button" class="drag-handle" data-drag-id="${track.entryId}" aria-label="Drag to reorder ${escapeHtml(track.title)}">
              ${dragHandleSvg}
            </button>
          `;
        }

        const classes = [
          "track-row",
          "is-clickable",
          state.mode === "browse" ? "has-quick-select" : "",
          isSelected ? "is-selected" : "",
          isReorderTarget ? "is-reorder-target" : "",
          isJustMoved ? "is-just-moved" : "",
          isPlayingRow ? "is-playing" : ""
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <li class="${classes}" data-entry-id="${track.entryId}">
            <div class="track-leading" ${state.mode === "browse" ? 'title="Tap to select"' : ""}>${leadingHtml}</div>
            <div class="track-art" ${state.mode === "browse" ? 'title="Tap to select"' : ""}>${getAlbumArtSvg(track.art)}</div>
            <div class="track-main">
              <div class="track-title">${escapeHtml(track.title)}</div>
              <div class="track-sub">
                ${track.explicit ? `<span class="explicit-badge" aria-label="Explicit">E</span>` : ""}
                <span class="track-artist">${escapeHtml(track.artist)}</span>
              </div>
            </div>
            <div class="track-right">
              <span class="track-duration ${state.mode === "browse" ? "has-hover-move" : ""}">${formatDuration(track.durationSec)}</span>
              ${rightControlHtml}
            </div>
            <span class="swipe-move-indicator" aria-hidden="true">Move &rarr;</span>
          </li>
        `;
      })
      .join("");

    // Attach row listeners cleanly (1-tap select, long-press select, touch swipe-move, play)
    el.trackList.querySelectorAll(".track-row").forEach((row) => {
      const entryId = row.dataset.entryId;
      let rowGesture = null;

      row.addEventListener("pointerdown", (e) => {
        if (state.mode !== "browse") return;
        if (
          e.target.closest(".track-more-btn") ||
          e.target.closest(".drag-handle") ||
          e.target.closest(".track-quick-move-btn")
        ) {
          return;
        }
        if (e.pointerType === "mouse" && e.button !== 0) return;

        const startX = e.clientX;
        const startY = e.clientY;
        const swipeCue = row.querySelector(".swipe-move-indicator");
        const longPressTimer = window.setTimeout(() => {
          if (!rowGesture) return;
          rowGesture.longPressed = true;
          suppressNextClickEntryId = entryId;
          enterOrganizeWithTrack(entryId);
        }, 350);

        rowGesture = {
          startX,
          startY,
          dx: 0,
          swiping: false,
          longPressed: false,
          pointerType: e.pointerType,
          longPressTimer,
          swipeCue
        };

        const onMove = (ev) => {
          if (!rowGesture) return;
          const dx = ev.clientX - rowGesture.startX;
          const dy = ev.clientY - rowGesture.startY;
          if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
            window.clearTimeout(rowGesture.longPressTimer);
          }
          if (rowGesture.pointerType === "touch" && dx < -14 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            rowGesture.swiping = true;
            rowGesture.dx = dx;
            const shift = Math.max(-68, dx);
            row.style.transform = `translateX(${shift}px)`;
            if (rowGesture.swipeCue) {
              rowGesture.swipeCue.style.opacity = String(Math.min(1, Math.abs(dx) / 48));
            }
          }
        };

        const onEnd = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onEnd);
          window.removeEventListener("pointercancel", onEnd);
          if (!rowGesture) return;
          window.clearTimeout(rowGesture.longPressTimer);

          const didSwipeMove = rowGesture.swiping && rowGesture.dx <= -48;
          row.style.transform = "";
          if (rowGesture.swipeCue) rowGesture.swipeCue.style.opacity = "0";
          rowGesture = null;

          if (didSwipeMove) {
            suppressNextClickEntryId = entryId;
            openSheet({
              type: "dest-picker",
              actionType: "move",
              entryIds: [entryId],
              pickerQuery: ""
            });
          }
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onEnd);
        window.addEventListener("pointercancel", onEnd);
      });

      row.addEventListener("click", (e) => {
        if (suppressNextClickEntryId === entryId) {
          suppressNextClickEntryId = null;
          return;
        }
        if (
          e.target.closest(".track-more-btn") ||
          e.target.closest(".drag-handle") ||
          e.target.closest(".track-quick-move-btn")
        ) {
          return;
        }
        if (state.mode === "organize") {
          toggleTrackSelection(entryId);
        } else if (state.mode === "reorder") {
          state.reorderIds = [entryId];
          renderPlaylistView();
          renderReorderBar();
        } else if (e.target.closest(".track-leading") || e.target.closest(".track-art")) {
          enterOrganizeWithTrack(entryId);
        } else {
          playPlaylistTrack(entryId);
        }
      });
    });

    el.trackList.querySelectorAll("[data-quick-move-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openSheet({
          type: "dest-picker",
          actionType: "move",
          entryIds: [btn.dataset.quickMoveId],
          pickerQuery: ""
        });
      });
    });

    el.trackList.querySelectorAll("[data-more-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openSheet({ type: "track-menu", entryId: btn.dataset.moreId });
      });
    });

    el.trackList.querySelectorAll("[data-drag-id]").forEach((handle) => {
      handle.addEventListener("pointerdown", (e) => {
        startTrackDrag(e, handle.dataset.dragId);
      });
    });
  }

  function toggleTrackSelection(entryId) {
    if (state.selectedIds.has(entryId)) {
      state.selectedIds.delete(entryId);
    } else {
      state.selectedIds.add(entryId);
    }
    renderTopHeaderMode(getActivePlaylist());
    renderPlaylistView();
    renderOrganizeDock();
  }

  function renderOrganizeDock() {
    const count = state.selectedIds.size;
    const disabled = count === 0;
    el.dockMoveBtn.disabled = disabled;
    el.dockCopyBtn.disabled = disabled;
    el.dockReorderBtn.disabled = disabled;
    el.dockRemoveBtn.disabled = disabled;
    el.organizeDockHint.textContent =
      count === 0
        ? "Tap songs above to select · Drag ≡ to reorder"
        : `${count} ${count === 1 ? "song" : "songs"} selected`;

    if (count === 0) {
      el.organizeQuickMove.hidden = true;
      el.organizeQuickMove.innerHTML = "";
    } else {
      const srcPlaylist = getActivePlaylist();
      const targets = state.playlists.filter((p) => p.id !== srcPlaylist.id);
      el.organizeQuickMove.hidden = false;
      el.organizeQuickMove.innerHTML = `
        <span class="quick-move-label">1-tap move:</span>
        ${targets
          .map((pl) => {
            const startPos = pl.tracks.length + 1;
            const endPos = pl.tracks.length + count;
            const posText = startPos === endPos ? `#${startPos}` : `#${startPos}–#${endPos}`;
            return `
              <button type="button" class="quick-move-chip" data-quick-dest="${escapeHtml(pl.id)}" title="Move ${count} ${count === 1 ? "song" : "songs"} to ${escapeHtml(pl.name)} at ${posText}">
                <span>&rarr; ${escapeHtml(pl.name)}</span>
                <span class="quick-move-pos">${posText}</span>
              </button>
            `;
          })
          .join("")}
      `;

      el.organizeQuickMove.querySelectorAll("[data-quick-dest]").forEach((chip) => {
        chip.addEventListener("click", () => {
          executeMoveOrCopy("move", Array.from(state.selectedIds), chip.dataset.quickDest);
        });
      });
    }

    syncToastOffset();
  }

  function renderReorderBar() {
    const playlist = getActivePlaylist();
    const total = playlist.tracks.length;
    const idSet = new Set(state.reorderIds);
    const positions = [];
    playlist.tracks.forEach((t, idx) => {
      if (idSet.has(t.entryId)) positions.push(idx + 1);
    });

    if (positions.length === 1) {
      el.reorderPosIndicator.textContent = `Position ${positions[0]} of ${total}`;
    } else if (positions.length > 1) {
      el.reorderPosIndicator.textContent = `${positions.length} tracks · ${formatPosRange(positions)} of ${total}`;
    } else {
      el.reorderPosIndicator.textContent = `Reorder tracks`;
    }

    // Check if any selected track can still move up or down
    let canMoveUp = false;
    let canMoveDown = false;
    for (let i = 1; i < playlist.tracks.length; i++) {
      if (idSet.has(playlist.tracks[i].entryId) && !idSet.has(playlist.tracks[i - 1].entryId)) {
        canMoveUp = true;
        break;
      }
    }
    for (let i = playlist.tracks.length - 2; i >= 0; i--) {
      if (idSet.has(playlist.tracks[i].entryId) && !idSet.has(playlist.tracks[i + 1].entryId)) {
        canMoveDown = true;
        break;
      }
    }

    el.reorderTopBtn.disabled = !canMoveUp;
    el.reorderUpBtn.disabled = !canMoveUp;
    el.reorderDownBtn.disabled = !canMoveDown;
    el.reorderBottomBtn.disabled = !canMoveDown;
  }

  function renderBottomChrome() {
    el.bottomModeBrowse.hidden = state.mode !== "browse";
    el.organizeDock.hidden = state.mode !== "organize";
    el.reorderBar.hidden = state.mode !== "reorder";

    if (state.mode === "organize") renderOrganizeDock();
    if (state.mode === "reorder") renderReorderBar();

    renderMiniPlayer();
    syncToastOffset();
  }

  function renderMiniPlayer() {
    const p = state.player;
    el.miniPlayerArt.innerHTML = getAlbumArtSvg(p.art);
    el.miniPlayerTitle.textContent = p.title;
    el.miniPlayerArtist.textContent = p.artist;
    if (el.miniPlayerTime) el.miniPlayerTime.textContent = formatDuration(p.elapsedSec);
    el.miniHeartBtn.classList.toggle("is-liked", p.liked);
    el.miniHeartBtn.setAttribute("aria-pressed", String(p.liked));
    const savedIcon = el.miniHeartBtn.querySelector(".mini-icon-saved");
    const unsavedIcon = el.miniHeartBtn.querySelector(".mini-icon-unsaved");
    if (savedIcon && unsavedIcon) {
      savedIcon.toggleAttribute("hidden", !p.liked);
      unsavedIcon.toggleAttribute("hidden", p.liked);
    }

    el.miniPlayBtn.querySelector(".mini-icon-play").toggleAttribute("hidden", p.isPlaying);
    el.miniPlayBtn.querySelector(".mini-icon-pause").toggleAttribute("hidden", !p.isPlaying);
    el.miniPlayBtn.classList.toggle("is-playing", p.isPlaying);

    const pct = p.durationSec > 0 ? Math.min(100, (p.elapsedSec / p.durationSec) * 100) : 0;
    el.miniProgressFill.style.width = `${pct.toFixed(1)}%`;
  }

  function renderLibraryView() {
    const revCount = getReversibleCount();
    el.libraryRecentBadge.textContent = String(revCount);
    el.libraryRecentBadge.classList.toggle("has-changes", revCount > 0);

    el.libraryPlaylistList.innerHTML = state.playlists
      .map(
        (pl) => `
          <li class="library-item ${pl.id === state.activePlaylistId ? "is-current" : ""}" data-lib-pl="${escapeHtml(pl.id)}">
            <div class="library-mosaic">${renderMosaicHtml(pl.tracks, pl.accent)}</div>
            <div class="library-item-info">
              <div class="library-item-name">${escapeHtml(pl.name)}</div>
              <div class="library-item-meta">Playlist &bull; ${pl.tracks.length} ${pl.tracks.length === 1 ? "song" : "songs"}</div>
            </div>
            <svg viewBox="0 0 24 24" width="18" height="18" style="color:var(--sp-text-muted)" aria-hidden="true">
              <path fill="currentColor" d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41Z" />
            </svg>
          </li>
        `
      )
      .join("");

    el.libraryPlaylistList.querySelectorAll("[data-lib-pl]").forEach((item) => {
      item.addEventListener("click", () => {
        switchToPlaylist(item.dataset.libPl);
      });
    });
  }

  function renderHomeView() {
    el.homePlaylistGrid.innerHTML = state.playlists
      .slice(0, 4)
      .map(
        (pl) => `
          <button type="button" class="home-tile" data-home-pl="${escapeHtml(pl.id)}">
            <div class="home-tile-art">${renderMosaicHtml(pl.tracks, pl.accent)}</div>
            <span class="home-tile-title">${escapeHtml(pl.name)}</span>
          </button>
        `
      )
      .join("");

    el.homeMixCards.innerHTML = state.playlists
      .map(
        (pl) => `
          <button type="button" class="home-card" data-home-pl="${escapeHtml(pl.id)}">
            <div class="home-card-art">${renderMosaicHtml(pl.tracks, pl.accent)}</div>
            <div class="home-card-title">${escapeHtml(pl.name)}</div>
            <div class="home-card-sub">${pl.tracks.length} songs</div>
          </button>
        `
      )
      .join("");

    el.homeView.querySelectorAll("[data-home-pl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchToPlaylist(btn.dataset.homePl);
      });
    });
  }

  function renderGlobalSearchView() {
    const q = state.globalSearchQuery.trim().toLowerCase();
    el.globalSearchClear.hidden = state.globalSearchQuery.length === 0;

    if (!q) {
      el.globalSearchResults.innerHTML = `
        <p class="empty-subtitle" style="margin-top:12px;">Search across all ${state.playlists.length} playlists by song title or artist.</p>
      `;
      return;
    }

    const matches = [];
    state.playlists.forEach((pl) => {
      pl.tracks.forEach((t) => {
        if (t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)) {
          matches.push({ playlist: pl, track: t });
        }
      });
    });

    if (matches.length === 0) {
      el.globalSearchResults.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">No results for "${escapeHtml(state.globalSearchQuery.trim())}"</p>
          <p class="empty-subtitle">Check spelling or search another song or artist.</p>
        </div>
      `;
      return;
    }

    el.globalSearchResults.innerHTML = matches
      .map(
        ({ playlist, track }) => `
          <button type="button" class="global-result-row" data-jump-pl="${escapeHtml(playlist.id)}" data-jump-entry="${escapeHtml(track.entryId)}">
            <div class="track-art">${getAlbumArtSvg(track.art)}</div>
            <div class="track-main">
              <div class="track-title">${escapeHtml(track.title)}</div>
              <div class="track-sub">
                ${track.explicit ? `<span class="explicit-badge">E</span>` : ""}
                <span class="track-artist">${escapeHtml(track.artist)} &bull; in ${escapeHtml(playlist.name)}</span>
              </div>
            </div>
          </button>
        `
      )
      .join("");

    el.globalSearchResults.querySelectorAll("[data-jump-pl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const plId = btn.dataset.jumpPl;
        const entryId = btn.dataset.jumpEntry;
        switchToPlaylist(plId);
        playPlaylistTrack(entryId);
        scrollEntryIntoView(entryId);
      });
    });
  }

  function renderTabs() {
    el.playlistView.hidden = state.activeTab !== "playlist";
    el.libraryView.hidden = state.activeTab !== "library";
    el.homeView.hidden = state.activeTab !== "home";
    el.searchView.hidden = state.activeTab !== "search";

    el.navTabs.forEach((tab) => {
      const target = tab.dataset.tab;
      const active =
        target === state.activeTab || (target === "library" && state.activeTab === "playlist");
      tab.classList.toggle("is-active", active);
    });

    if (state.activeTab === "playlist") renderPlaylistView();
    if (state.activeTab === "library") renderLibraryView();
    if (state.activeTab === "home") renderHomeView();
    if (state.activeTab === "search") renderGlobalSearchView();
  }

  function renderAll() {
    renderStudyControls();
    renderTabs();
    renderBottomChrome();
    renderToast();
  }

  // ============================================================
  // Navigation & Playback Controls
  // ============================================================
  function clearActiveDrag() {
    window.removeEventListener("pointermove", onDragPointerMove);
    window.removeEventListener("pointerup", onDragPointerUp);
    window.removeEventListener("pointercancel", onDragPointerUp);
    if (dragState && dragState.rafScrollId) {
      window.cancelAnimationFrame(dragState.rafScrollId);
    }
    dragState = null;
    pendingDrag = null;
    suppressNextClickEntryId = null;
    if (el.dragLayer) el.dragLayer.innerHTML = "";
  }

  function switchToPlaylist(playlistId) {
    clearActiveDrag();
    closeSheet();
    state.mode = "browse";
    state.selectedIds.clear();
    state.reorderIds = [];
    state.reorderBeforeOrder = null;
    state.activePlaylistId = playlistId;
    state.activeTab = "playlist";
    state.searchQuery = "";
    state.sortBy = "custom";
    el.searchInput.value = "";
    el.playlistScroll.scrollTop = 0;
    el.playlistStickyTop.classList.remove("is-stuck", "is-scrolled");
    renderAll();
  }

  function switchTab(tabName) {
    if (state.mode !== "browse") return;
    closeSheet();
    state.activeTab = tabName;
    renderAll();
  }

  function playPlaylistTrack(entryId) {
    const playlist = getActivePlaylist();
    const track = playlist.tracks.find((t) => t.entryId === entryId);
    if (!track) return;

    if (state.player.entryId === track.entryId) {
      state.player.isPlaying = !state.player.isPlaying;
    } else {
      state.player.entryId = track.entryId;
      state.player.title = track.title;
      state.player.artist = track.artist;
      state.player.art = { ...track.art };
      state.player.durationSec = track.durationSec;
      state.player.elapsedSec = 0;
      state.player.isPlaying = true;
    }

    renderPlaylistView();
    renderMiniPlayer();
  }

  function toggleMainPlaylistPlay() {
    const playlist = getActivePlaylist();
    if (playlist.tracks.length === 0) return;

    const currentInPlaylist = playlist.tracks.some(
      (t) => t.entryId === state.player.entryId
    );
    if (currentInPlaylist) {
      state.player.isPlaying = !state.player.isPlaying;
    } else {
      const first = playlist.tracks[0];
      state.player.entryId = first.entryId;
      state.player.title = first.title;
      state.player.artist = first.artist;
      state.player.art = { ...first.art };
      state.player.durationSec = first.durationSec;
      state.player.elapsedSec = 0;
      state.player.isPlaying = true;
    }
    renderPlaylistView();
    renderMiniPlayer();
  }

  function startPlaybackLoop() {
    window.setInterval(() => {
      if (!state.player.isPlaying) return;
      state.player.elapsedSec += 1;
      if (state.player.elapsedSec >= state.player.durationSec) {
        // Advance to next track in active playlist
        const playlist = getActivePlaylist();
        const idx = playlist.tracks.findIndex((t) => t.entryId === state.player.entryId);
        if (playlist.tracks.length > 0) {
          const next = playlist.tracks[(idx + 1) % playlist.tracks.length];
          state.player.entryId = next.entryId;
          state.player.title = next.title;
          state.player.artist = next.artist;
          state.player.art = { ...next.art };
          state.player.durationSec = next.durationSec;
          state.player.elapsedSec = 0;
          if (state.activeTab === "playlist") renderPlaylistView();
        } else {
          state.player.elapsedSec = 0;
          state.player.isPlaying = false;
        }
      }
      renderMiniPlayer();
    }, 1000);
  }

  function resetDemo() {
    clearActiveDrag();
    closeSheet();
    dismissToast();
    state.playlists = buildInitialPlaylists();
    state.activePlaylistId = "late-night-study";
    state.activeTab = "playlist";
    state.mode = "browse";
    state.searchQuery = "";
    state.globalSearchQuery = "";
    state.sortBy = "custom";
    state.selectedIds.clear();
    state.reorderIds = [];
    state.reorderBeforeOrder = null;
    state.highlightIds.clear();
    state.pendingHighlightOnSheetClose = null;
    state.changeHistory = [];
    state.shuffleOn = false;
    state.downloaded = true;
    const first = state.playlists[0].tracks[0];
    state.player = {
      title: first.title,
      artist: first.artist,
      art: { ...first.art },
      durationSec: first.durationSec,
      elapsedSec: 42,
      entryId: first.entryId,
      isPlaying: false,
      liked: true
    };
    el.searchInput.value = "";
    el.globalSearchInput.value = "";
    el.playlistScroll.scrollTop = 0;
    el.playlistStickyTop.classList.remove("is-stuck", "is-scrolled");
    renderAll();
  }

  // ============================================================
  // Event Binding
  // ============================================================
  function bindEvents() {
    // Outside Study Demo Controls
    el.studyToggleBtn.addEventListener("click", () => {
      const collapsed = el.studyControlsBody.hidden;
      el.studyControlsBody.hidden = !collapsed;
      el.studyToggleBtn.textContent = collapsed ? "Hide Playlists" : "Show Playlists";
      el.studyToggleBtn.setAttribute("aria-expanded", String(collapsed));
    });

    el.studyResetBtn.addEventListener("click", resetDemo);

    // Sticky top header scroll opacity (opaque scrim immediately once scrollTop > 8)
    el.playlistScroll.addEventListener("scroll", () => {
      const st = el.playlistScroll.scrollTop;
      el.playlistStickyTop.classList.toggle("is-stuck", st > 8);
      el.playlistStickyTop.classList.toggle("is-scrolled", st > 135);
    });

    // Back & Recent Changes
    el.playlistBackBtn.addEventListener("click", () => switchTab("library"));
    el.recentChangesBtn.addEventListener("click", () => openSheet({ type: "recent" }));
    el.libraryRecentBtn.addEventListener("click", () => openSheet({ type: "recent" }));

    // Playlist Hero Actions
    el.shuffleToggleBtn.addEventListener("click", () => {
      state.shuffleOn = !state.shuffleOn;
      renderPlaylistView();
    });

    el.downloadToggleBtn.addEventListener("click", () => {
      state.downloaded = !state.downloaded;
      renderPlaylistView();
    });

    el.playlistPlayBtn.addEventListener("click", toggleMainPlaylistPlay);

    el.enterOrganizeBtn.addEventListener("click", () => {
      dismissToast();
      state.mode = "organize";
      state.selectedIds.clear();
      renderAll();
    });

    // Organize Header & Dock
    el.organizeSelectAllBtn.addEventListener("click", () => {
      const visible = getVisibleTracks(getActivePlaylist());
      const allSelected =
        visible.length > 0 && visible.every((t) => state.selectedIds.has(t.entryId));
      if (allSelected) {
        visible.forEach((t) => state.selectedIds.delete(t.entryId));
      } else {
        visible.forEach((t) => state.selectedIds.add(t.entryId));
      }
      renderTopHeaderMode(getActivePlaylist());
      renderPlaylistView();
      renderOrganizeDock();
    });

    el.organizeClearBtn.addEventListener("click", () => {
      state.selectedIds.clear();
      renderTopHeaderMode(getActivePlaylist());
      renderPlaylistView();
      renderOrganizeDock();
    });

    el.organizeDoneBtn.addEventListener("click", () => {
      state.mode = "browse";
      state.selectedIds.clear();
      renderAll();
    });

    el.dockMoveBtn.addEventListener("click", () => {
      if (state.selectedIds.size === 0) return;
      openSheet({
        type: "dest-picker",
        actionType: "move",
        entryIds: Array.from(state.selectedIds),
        pickerQuery: ""
      });
    });

    el.dockCopyBtn.addEventListener("click", () => {
      if (state.selectedIds.size === 0) return;
      openSheet({
        type: "dest-picker",
        actionType: "copy",
        entryIds: Array.from(state.selectedIds),
        pickerQuery: ""
      });
    });

    el.dockReorderBtn.addEventListener("click", () => {
      if (state.selectedIds.size === 0) return;
      requestEnterReorder(Array.from(state.selectedIds));
    });

    el.dockRemoveBtn.addEventListener("click", () => {
      const ids = Array.from(state.selectedIds);
      if (ids.length === 0) return;
      if (ids.length === 1) {
        executeRemove(ids);
      } else {
        openSheet({ type: "bulk-remove-confirm", entryIds: ids });
      }
    });

    // Reorder Mode Controls
    el.reorderTopBtn.addEventListener("click", () => stepReorder("top"));
    el.reorderUpBtn.addEventListener("click", () => stepReorder("up"));
    el.reorderDownBtn.addEventListener("click", () => stepReorder("down"));
    el.reorderBottomBtn.addEventListener("click", () => stepReorder("bottom"));
    el.reorderTopDoneBtn.addEventListener("click", finishReorderMode);
    el.reorderBottomDoneBtn.addEventListener("click", finishReorderMode);

    // Search & Sort Controls
    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      renderPlaylistView();
      if (state.mode === "organize") {
        renderTopHeaderMode(getActivePlaylist());
      }
    });

    const clearPlaylistSearch = () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      renderPlaylistView();
      if (state.mode === "organize") {
        renderTopHeaderMode(getActivePlaylist());
      }
    };

    el.searchClearBtn.addEventListener("click", () => {
      clearPlaylistSearch();
      el.searchInput.focus();
    });
    el.searchStripClear.addEventListener("click", clearPlaylistSearch);

    el.trackEmptyAction.addEventListener("click", () => {
      if (getActivePlaylist().tracks.length === 0) {
        openSheet({ type: "recent" });
      } else {
        clearPlaylistSearch();
      }
    });

    el.sortPillBtn.addEventListener("click", () => openSheet({ type: "sort-picker" }));
    el.switchCustomOrderBtn.addEventListener("click", () => {
      state.sortBy = "custom";
      renderPlaylistView();
    });

    // Global Search
    el.globalSearchInput.addEventListener("input", () => {
      state.globalSearchQuery = el.globalSearchInput.value;
      renderGlobalSearchView();
    });
    el.globalSearchClear.addEventListener("click", () => {
      state.globalSearchQuery = "";
      el.globalSearchInput.value = "";
      renderGlobalSearchView();
      el.globalSearchInput.focus();
    });

    // Bottom Navigation & Mini-Player
    el.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchTab(tab.dataset.tab));
    });

    el.miniHeartBtn.addEventListener("click", () => {
      state.player.liked = !state.player.liked;
      renderMiniPlayer();
    });

    el.miniPlayBtn.addEventListener("click", () => {
      state.player.isPlaying = !state.player.isPlaying;
      if (state.activeTab === "playlist") renderPlaylistView();
      renderMiniPlayer();
    });

    // Sheet Backdrop & Escape key
    el.sheetBackdrop.addEventListener("click", closeSheet);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeSheet) {
        closeSheet();
      }
    });

    // Horizontal click-and-drag + wheel scrolling for 1-tap quick-move strip
    let qmDrag = null;
    let qmSuppressClick = false;
    el.organizeQuickMove.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      qmDrag = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startScrollLeft: el.organizeQuickMove.scrollLeft,
        moved: false,
      };
    });
    window.addEventListener("pointermove", (e) => {
      if (!qmDrag || e.pointerId !== qmDrag.pointerId) return;
      const dx = e.clientX - qmDrag.startX;
      if (!qmDrag.moved && Math.abs(dx) > 5) {
        qmDrag.moved = true;
        el.organizeQuickMove.classList.add("is-dragging");
      }
      if (qmDrag.moved) {
        el.organizeQuickMove.scrollLeft = qmDrag.startScrollLeft - dx;
      }
    });
    const endQmDrag = (e) => {
      if (!qmDrag || e.pointerId !== qmDrag.pointerId) return;
      if (qmDrag.moved) {
        qmSuppressClick = true;
        setTimeout(() => {
          qmSuppressClick = false;
        }, 50);
      }
      el.organizeQuickMove.classList.remove("is-dragging");
      qmDrag = null;
    };
    window.addEventListener("pointerup", endQmDrag);
    window.addEventListener("pointercancel", endQmDrag);
    el.organizeQuickMove.addEventListener(
      "click",
      (e) => {
        if (qmSuppressClick) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
    el.organizeQuickMove.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          el.organizeQuickMove.scrollLeft += e.deltaY;
          e.preventDefault();
        }
      },
      { passive: false }
    );

    // ResizeObserver keeps toast offset guaranteed non-overlapping
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(syncToastOffset);
      ro.observe(el.bottomChrome);
    }
    window.addEventListener("resize", syncToastOffset);
  }

  // ============================================================
  // Initialize
  // ============================================================
  bindEvents();
  startPlaybackLoop();
  renderAll();
})();
