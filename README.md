# 🎵 Music Theory Site — Setup Guide

## Quick Start

### 1. Put the files in the right place
Make sure your folder looks like this:
```
music-theory-site/
├── server.js
├── package.json
└── public/
    └── index.html
```

### 2. Open a terminal IN the project folder
In Windows Explorer, navigate into the `music-theory-site` folder, then:
- Hold **Shift** + right-click → "Open PowerShell window here"
- OR open CMD and type: `cd C:\path\to\music-theory-site`

### 3. Install dependencies (first time only)
```
npm install
```

### 4. Start the server
```
node server.js
```

### 5. Open in browser
Go to: **http://localhost:3000**

---

## Adding Your API Key
In the **AI Music Coach** tab, paste your Claude API key (starts with `sk-ant-…`).
It's saved in your browser only — never sent anywhere except Anthropic's API.

Get a key at: https://console.anthropic.com

---

## Common Errors

| Error | Fix |
|-------|-----|
| `Cannot find module` | You're not running the command from inside the project folder. Use `cd music-theory-site` first. |
| `Cannot find module 'express'` | Run `npm install` first. |
| `EADDRINUSE port 3000` | Something else is using port 3000. Change the port: `set PORT=3001 && node server.js` |
