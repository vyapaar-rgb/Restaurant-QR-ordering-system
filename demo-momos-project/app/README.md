# 🥟 DEMO MOMOS – Smart QR Code Table Ordering System

> **WhatsApp:** `7838956429` (`+91 78389 56429`)  
> An in-store digital restaurant ordering system built for dine-in customers. Guests scan the QR code on their table, customize dishes (Half/Full plate, spice level, chutneys, toppings), and send orders straight to the Kitchen Display System (KDS) without calling a waiter.

---

## 📦 Package Structure

```text
demo-momos-project/
├── demo-momos.html        ← Standalone single-file demo (double-click to open, no server needed)
├── START-SERVER.bat       ← One-click Windows launcher for the full-stack Node.js server
├── README.md              ← This guide
└── app/                   ← Complete full-stack source & production build
    ├── dist/              ← Ready-to-run compiled frontend
    ├── public/            ← Logo SVG
    ├── server/            ← Zero-dependency REST API & JSON database (store.json)
    ├── src/               ← React 19 + TypeScript + Tailwind CSS source
    ├── index.html
    ├── package.json
    ├── server.js
    └── tsconfig / vite / tailwind configs
```

---

## 🚀 Two Ways to Run

### Option 1: Instant Demo (No Setup)
Simply double-click **`demo-momos.html`** to open it directly in Chrome, Edge, or any modern browser.  
All Customer Menu, KDS, Admin Billing, QR Studio, and `DEMO10` coupons work offline using built-in `localStorage` persistence.

- To reset demo data, run `window.resetDemoMomosData()` in the browser DevTools Console.

### Option 2: Full-Stack Local Server
Double-click **`START-SERVER.bat`**, or run in terminal inside `app/`:
```bash
node server.js
```
*(If you modify source files, run `npm install && npm run build` first.)*

| Interface | URL (default port `3000`, falls back to `3001`) |
| :--- | :--- |
| **Customer Menu (Table 01)** | `http://localhost:3000/?table=01&token=MM-SEC-T01-9182` |
| **Customer Menu (Table 04)** | `http://localhost:3000/?table=04&token=MM-SEC-T04-6455` |
| **Kitchen Display System (KDS)** | `http://localhost:3000/?view=kds` |
| **Admin & Table Billing POS** | `http://localhost:3000/?view=admin` |

> **Admin Login Credentials**  
> **Username:** `admin`  
> **Password:** `password123`

---

## ✨ Key Features

1. **Secure QR Table Ordering**
   - Unique QR URL & security token per table (`MM-SEC-T01-...`) preventing casual URL tampering (`403` guard).
   - 10 pre-configured tables (add/edit/reset from Admin).
   - Built-in top switcher bar to jump between **Customer QR Menu**, **Kitchen KDS**, and **Admin & Billing**.

2. **Mobile-First Customer Menu**
   - 12 categories, 16 dishes, live search, and Pure Veg toggle.
   - Full / Half plate pricing, spice levels (`Mild`, `Medium`, `Extra Spicy 🔥`), extra chutneys & toppings, and kitchen notes.
   - Multi-round ordering linked to one table session + live order status tracker.
   - Waiter assistance bell (*Call Waiter*, *Water*, *Extra Chutney*, *Request Bill*).
   - Coupon support: **`DEMO10`** (10% off above ₹199), **`FEAST50`** (₹50 off above ₹399), **`VIP15`** (15% off above ₹499).
   - Clickable **WhatsApp (`7838956429`)** contact links; no physical address required.

3. **Kitchen Display System (KDS)**
   - High-contrast dark tablet screen with synthesized audio chime alerts for new orders.
   - Order workflow: `NEW ORDER` → `ACCEPTED` → `PREPARING` → `READY` → `SERVED`.
   - Elapsed rush timer warnings, special instruction highlights, table filter, and waiter call resolution.

4. **Admin Dashboard, Billing & QR Studio**
   - Live floor plan with table occupancy & one-tap reset.
   - Consolidated multi-round Master Table Bill with 5% GST, dynamic UPI QR (`demomomos@upi`), Cash/UPI/Card settlement, and printable receipt (shows WhatsApp `7838956429`, no address).
   - Individual & bulk printable QR table tent cards with PNG download.
   - Menu & live stock toggle, coupons manager, CSV export, and sales analytics.

---

## 🛠️ Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, `qrcode`
- **Backend:** Zero-dependency Node.js HTTP REST API (`server.js`, `server/apiHandler.js`)
- **Storage:** JSON file persistence (`server/data/store.json`) for server mode; `localStorage` for standalone HTML mode
- **Audio:** Web Audio API synthesizer (no external sound files)
