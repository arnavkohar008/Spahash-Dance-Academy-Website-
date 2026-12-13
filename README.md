# SPAHASH - Multi-View Single-Page Site for a Dance Academy (Case Study 130)

## Project Structure
- `index.html` - Page skeleton (Header, Nav, Main container, Footer) and `<template>` views
- `style.css` - Clean, responsive styling and active nav link highlighting
- `app.js` - Hash router, `fetch()` + caching logic, DOM rendering, and form validation
- `classes.json` - Dance classes schedule data
- `instructors.json` - Dance instructors profile data
- `images/` - Local banner and instructor avatar images

## How to Run Locally
Because `app.js` uses `fetch()` to load `classes.json` and `instructors.json`, open the folder using a local server (browsers block `fetch()` on `file://` URLs):
1. **Using VS Code:** Install the **Live Server** extension -> Right-click `index.html` -> Click **Open with Live Server**.
2. **Using Python:** Run `python -m http.server 8000` inside the project folder and open `http://localhost:8000`.
