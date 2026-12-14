# Spotify Playlist Management Prototype

Interactive high-fidelity web prototype for the Georgia Tech CS6750 (Human-Computer Interaction) team project **Improving the Spotify Experience** (Group: Overloaded Cognition).

## Features
- **Persistent Search & Sort:** In-playlist search bar and direct sort selector (`Custom order`, `Title`, etc.).
- **Drag-to-Reorder:** Direct drag handles for reordering tracks inside the playlist view.
- **Bulk Organize Mode:** Multi-select tracks with 1-tap destination playlist pills and batch actions (Move, Copy, Remove).
- **Universal Undo & Recent Changes:** Non-blocking undo toast and a Recent Changes drawer that restores removed or moved tracks to their original positions.

## Run Locally
Open `index.html` directly in a browser, or serve the directory with any static server:

```bash
python3 -m http.server 8000
```

Live demo: https://www.timothywang.ca/spotify-playlist-prototype/
