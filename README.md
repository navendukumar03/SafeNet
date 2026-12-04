# SafeNet - Digital Safety & AI Literacy

SafeNet is a responsive learning platform for digital safety and AI literacy. It combines guided lessons, assessments, progress tracking, and interactive tools in one browser-based experience.

## Features

- Five learning tracks: AI Literacy, Cybersecurity, Digital Privacy, Prompt Engineering, and Information Verification.
- A dashboard for module progress, recent activity, and learning recommendations.
- Interactive assessments with immediate feedback, plus analytics and the Achievement Journey.
- Light and dark themes with animated transitions. The Achievement Journey includes a night-sky scene in dark mode.
- A local profile with a customizable name and photo.
- SafeNet AI Tutor and Prompt Studio, served through the PHP proxy and Google Gemini (Groq is also supported).
- A phishing red-flag checker and privacy checklist that run locally in the browser.
- Curated learning videos and responsive layouts for desktop, tablet, and mobile.
- A dashboard starfield that animates on interaction, pauses off-screen, and respects reduced-motion preferences.
- Progress, theme choice, and profile information are saved in the current browser.

## Requirements

- PHP CLI with the cURL extension enabled.
- A Google Gemini API key for the AI Tutor and AI-powered Prompt Studio features.
- Internet access for the configured AI API and externally hosted fonts, icons, and videos.

The learning pages and local tools work without an API key; AI-powered features require one.

## Run locally with PHP

Open PowerShell in the project folder. Set the Gemini API key in that terminal, then start PHP's built-in development server from the project root:

```powershell
cd C:\path\to\SafeNet
$env:GEMINI_API_KEY = "your-new-gemini-api-key"
php -S 127.0.0.1:8000
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. Stop the server with `Ctrl+C`.

The environment variable must be set in the same terminal before starting PHP. If you change it, restart the server. Keep the key out of source files and version control; the PHP proxy reads it on the server and does not expose it to browser JavaScript. The proxy uses `gemini-3.5-flash-lite` by default; set `GEMINI_MODEL` before starting PHP to use another Gemini model.

On Windows, the proxy verifies HTTPS using the native Windows certificate store. Other PHP/cURL setups may need a trusted CA bundle configured with `curl.cainfo` in `php.ini`.

For existing Groq setups, `GROQ_API_KEY` remains supported when `GEMINI_API_KEY` is not set.

If an API key was shared in chat, placed in a source file, or committed, revoke it and create a replacement before using the AI features.

## Privacy and data

- Learning progress, theme preference, and profile details are stored in the browser's `localStorage` on this device.
- The phishing checker evaluates pasted text locally and does not send it to the AI service.
- Messages submitted to the AI Tutor or Prompt Studio are sent to Google Gemini (or Groq for existing Groq setups) through `proxy.php`. Avoid entering sensitive or private information.

## Project structure

```text
SafeNet/
├── index.html
├── proxy.php
├── README.md
├── assets/
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── data.js
│   ├── storage.js
│   └── theme-bootstrap.js
└── pages/
    ├── about.html
    ├── ai-literacy.html
    ├── analytics.html
    ├── assessment.html
    ├── cybersecurity.html
    ├── digital-privacy.html
    ├── information-verification.html
    ├── phishing-checker.html
    ├── prompt-engineering.html
    ├── prompt-studio.html
    └── resources.html
```
