# 🎫 Ticket Management — Multi-Framework Project

A **Ticket Management Web Application** built using **three distinct frontend frameworks** — **React**, **Vue.js**, and **Twig (PHP)**.  
This project demonstrates how the same application can be implemented across multiple technologies, maintaining consistent UI/UX and functionality.

---

## 🚀 Project Overview

The **Ticket Management App** allows users to:
- Register and log in securely  
- Create, view, and manage support tickets  
- Access a personalized dashboard with ticket stats  
- Log out safely and return to the landing page  

Each framework version follows the same core structure and design principles, but implemented differently to showcase flexibility and framework mastery.

---

## 🧩 Framework Implementations

### 1. **React Version**
Located in: `/ticket-generator-react/`

**Tech Stack:**
- React (Vite)
- React Router
- Tailwind CSS
- Context API for auth state
- Toast notifications

**Run locally:**
```bash
cd ticket-generator-react
npm install
npm run dev

. Vue Version

Located in: /ticket-generator-vue/

Tech Stack:

Vue 3 (Vite)

Vue Router

Pinia (for state management)

Tailwind CSS

Toastification for alerts

Run locally:
cd ticket-generator-vue
npm install
npm run dev

Twig + PHP Version

Located in: /ticket-generator-twig/

Tech Stack:

PHP (Twig templating engine)

Simple PHP router and session-based authentication

CSS for styling (Tailwind-inspired layout)

Server-rendered pages

Run locally (XAMPP, Laragon, or PHP CLI):

cd ticket-generator-twig
php -S localhost:8000
