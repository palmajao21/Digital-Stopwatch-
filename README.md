# Simple Stopwatch

## Background
This is a small, single-page stopwatch web app built with HTML, CSS, and JavaScript. It's intended as a minimal example project for learning DOM manipulation and timers.

## Features
- Start, Stop, and Reset controls
- Display of elapsed time in minutes:seconds:milliseconds
- Simple, responsive UI using plain CSS

## Installation
No build tools or package managers are required — the project is pure static frontend files.

1. Clone or download the repository to your machine.
2. Open the project folder and either:

- Open `index.html` directly in your browser (double-click the file), or

- Serve the folder with a simple static server (recommended for consistent behavior):

```bash
# Python 3 (runs on port 8000)
python -m http.server 8000

# Node (using http-server if installed)
# npx http-server -p 8000
```

Then open `http://localhost:8000` in your browser.

## Usage
- Click "Start" to begin timing.
- Click "Stop" to pause.
- Click "Reset" to clear the time to 00:00:000.

## Development
- Files to edit: `index.html`, `style.css`, `script.js`.
- No build step required — changes reflected after refresh.

## License
Feel free to use and modify this code for learning or personal projects.
