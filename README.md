# 🎨 HTML Beautifier & Minifier

A powerful, all-in-one web tool to **beautify**, **minify**, and **format** HTML and JSON directly in your browser — no installation, no server, no data leaves your machine.

Built with ❤️ by [Ederson Jr Santos](https://github.com/edersonjrsantos) — [Evolution Services Ltda.](https://www.evolutionservices.com.br)

---

## 📸 Screenshots

### Main Interface Render View
<img src="https://github.com/edersonjrsantos/docs/blob/main/html-beauty/html-beauty-home.png" alt="Main Interface" width="400">

### View-Screen Preview Mode
<img src="https://github.com/edersonjrsantos/docs/blob/main/html-beauty/html-beauty-view-screen.png" alt="View-Screen Preview Mode" width="400">

### Render Code Minify
![Render View]()
<img src="https://github.com/edersonjrsantos/docs/blob/main/html-beauty/html-beauty-minify.png" alt="Render Code Minify" width="400">

---

## ✨ Features

- 🪄 **Beautify HTML** — Auto-indents and formats messy HTML with clean, readable structure
- 🗜️ **Minify HTML** — Strips whitespace, comments, and newlines (preserving `<script>` and `<style>` content)
- 🧩 **Format JSON** — Auto-detects JSON input and pretty-prints with 2-space indentation
- 🔍 **Auto-Detection** — Instantly recognizes whether the input is HTML or JSON
- 👁️ **Dual View Modes** — Toggle between *Code* view and live *Render* view
- 🖥️ **Full-Screen Preview** — Open rendered HTML in a modal with an iframe
- 📋 **Copy to Clipboard** — One-click copy of the processed result
- 💾 **Download** — Save the result as `.html` or `.json`
- 📂 **File Upload** — Load local `.html`, `.htm`, or `.json` files
- 📊 **Live Statistics** — Character count, line count, word count, file size, compression ratio, and bytes saved
- 🌙 **Dark Theme** — Powered by CodeMirror's Dracula theme
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- 🔔 **Toast Notifications** — Smooth, non-intrusive feedback for every action
- 🔒 **100% Client-Side** — No server calls, no tracking, no data collection

---

## 🚀 Getting Started

### Prerequisites

None. This is a **pure static project** — no build tools, no npm, no dependencies to install.

### Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/edersonjrsantos/html-beauty.git
   cd html-beautifier
   ```

2. Open `index.html` in your browser — that's it!

Or, for a local server (recommended for iframe rendering):
```bash
# Python 3
python -m http.server 8080

# Node.js
npx serve
```

Then visit `http://localhost:8080`.

---

## 🎮 Usage

1. **Paste** or **upload** your HTML or JSON content into the left editor
2. The app **auto-detects** the content type and processes it
3. Use the buttons in the middle column to:
   - 🪄 **Beautify** — Format HTML with proper indentation
   - 🗜️ **Minify** — Compress HTML by removing whitespace
   - 🧩 **JSON** — Pretty-print JSON
   - 👁️ **View** — Preview rendered HTML inline
   - 🖥️ **View Screen** — Full-screen preview
   - 📋 **Copy** — Copy result to clipboard
   - 💾 **Download** — Save result as a file
   - 📂 **Open** — Load a file from disk
   - 🧹 **Clear** — Reset both editors

### ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Enter` | Beautify HTML |
| `Ctrl + Shift + M` | Minify HTML |
| `Esc` | Close full-screen preview |

---

## 🧱 Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5 / CSS3 / Vanilla JS** | Core application (no framework) |
| [CodeMirror 5](https://codemirror.net/5/) | Code editor with syntax highlighting |
| [Font Awesome 6](https://fontawesome.com/) | Icon set |
| [Dracula Theme](https://draculatheme.com/) | CodeMirror dark theme |

---

## 📁 Project Structure

```
html-beautifier/
├── index.html                 # Main HTML entry point
├── css/
│   └── evs-html-beauty.css    # Application styles
├── js/
│   └── evs-html-beautify.js   # Application logic
└── docs/                      # Screenshots for README
    ├── screenshot-main.png
    ├── screenshot-fullscreen.png
    └── screenshot-render.png
```

---

## 🎨 How It Works

### Content Auto-Detection
The app analyzes the input to determine whether it is:
- **JSON** → if it starts with `{` or `[` and parses successfully
- **HTML** → if it contains HTML tags or a `<!DOCTYPE html>` declaration
- **Unknown** → falls back to raw display

### Beautify Algorithm
A lightweight, dependency-free tokenizer walks the HTML character by character, respecting:
- Tag boundaries (`<` … `>`)
- Self-closing tags (`<br>`, `<img>`, `<input>`, etc.)
- Attribute strings (`"..."` / `'...'`)

### Minify Algorithm
- Removes HTML comments
- Collapses whitespace between tags
- Preserves `<script>` and `<style>` blocks intact

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/edersonjrsantos/html-beautifier/issues).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

© 2026 — **All rights reserved.**
If used, please provide credit to **Ederson Jr Santos** — [Evolution Services Ltda.](https://www.evolutionservices.com.br)

---

## 👤 Author

**Ederson Jr Santos**
- GitHub: [@edersonjrsantos](https://github.com/edersonjrsantos)
- Company: [Evolution Services Ltda.](https://www.evolutionservices.com.br)

---

## ⭐ Show Your Support

If this project helped you, please give it a ⭐ on GitHub — it means a lot!

---

<p align="center">
  Made with ❤️ in Brazil 🇧🇷 by <a href="https://www.evolutionservices.com.br">Evolution Services Ltda.</a>
</p>