<div align="center">

# 🔐 Auth System

**A lightweight, client-side authentication demo built with vanilla HTML, CSS, and JavaScript.**

Registration · Login · Protected Dashboard · Salted Password Hashing

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
[![No Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)]()

[Features](#-features) · [Demo](#-demo) · [Quick Start](#-quick-start) · [Project Structure](#-project-structure) · [How It Works](#-how-it-works) · [Security](#-security) · [Roadmap](#-roadmap)

</div>

---

## 📖 Overview

**Auth System** is a fully functional, front-end-only authentication demo. It implements the complete user lifecycle — registration, credential validation, session handling, and a protected dashboard — using only browser-native APIs.

It's designed as:

- 🎓 A **learning resource** for understanding auth flows
- 🧪 A **starting template** for prototypes and small projects
- 🔍 A **reference implementation** for password hashing and session guards

> **⚠️ Not for production.** This project hashes passwords in the browser and stores data in `localStorage`. See the [Security](#-security) section before deploying anything real.

---

## ✨ Features

| Feature                     | Description                                               | Status |
| --------------------------- | --------------------------------------------------------- | :----: |
| **User Registration**       | Username, email, and password with client-side validation |   ✅   |
| **Password Rules**          | Minimum 8 characters, at least 1 number                   |   ✅   |
| **Duplicate Detection**     | Case-insensitive username/email uniqueness check          |   ✅   |
| **Secure Login**            | Salted SHA-256 hashing via Web Crypto API                 |   ✅   |
| **Generic Errors**          | No field-level hints leaked on failed login               |   ✅   |
| **Protected Dashboard**     | Session guard redirects unauthenticated visitors          |   ✅   |
| **Logout**                  | Clears session and redirects to login                     |   ✅   |
| **No Plain-Text Passwords** | Every password stored as `salt + SHA-256` hash            |   ✅   |
| **Form Validation**         | Empty submissions blocked on both forms                   |   ✅   |
| **Zero Dependencies**       | No npm, no build step, no framework                       |   ✅   |

---

## 🎮 Demo

## 🎮 Demo

[Watch Login Authentication System Demo](https://github.com/ukazimchisom/OIBSIP/releases/download/v1.0.0/login.mp4)

## Screenshot

![Login Authentication System screenshot](/webDev-L2-Login-authentication-system/images/login.png)

## Screenshot ![Todo App screenshot](/webDev-L2-Login-authentication-system/images/login.png)

| Screen        | Preview                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| **Register**  | Fields: username, email, password · inline validation · duplicate check |
| **Login**     | Fields: username-or-email, password · generic error messages            |
| **Dashboard** | Welcome message · protected route · logout button                       |

**Try it locally:**

```bash
# 1. Clone
git clone https://github.com/your-username/auth-system.git
cd auth-system

# 2. Serve (recommended — some browsers need a secure context for Web Crypto)
python3 -m http.server 8080

# 3. Open
# → http://localhost:8080/index.html
```
