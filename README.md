# Invoice Studio — React, TypeScript & PWA

A responsive invoice management app based on the supplied invoice reference. It works in desktop browsers and can be installed on supported phones as a Progressive Web App (PWA).

## Features

- Live invoice preview with four themes
- Upload a business logo (up to 2MB)
- Automatic invoice numbering (`INV-YYYY-0001`)
- Customer, business, bank and payment details
- Add/remove invoice items and automatic totals
- Save, edit, duplicate, search and delete invoices
- Draft / sent / paid / overdue statuses
- Download invoice as PDF
- Automatic local draft saving
- Export and import JSON backups
- Installable PWA with app icon and offline app-shell caching
- Responsive mobile layout with Edit / Preview switch

## Folder structure

```text
src/
├── assets/
├── components/
│   ├── form/
│   ├── history/
│   ├── invoice/
│   ├── layout/
│   └── ui/
├── data/
├── hooks/
├── styles/
├── types/
├── utils/
├── App.tsx
├── main.tsx
└── vite-env.d.ts
public/
├── apple-touch-icon.png
├── favicon.svg
├── pwa-192x192.png
└── pwa-512x512.png
```

## Requirements

- Node.js 20.19+ (your Node 23.x installation is suitable)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Install on a phone

The PWA install prompt works after deployment to a secure HTTPS domain. `localhost` is also treated as secure for local testing.

- **Android:** Open the deployed site in Chrome, then choose Install app / Add to Home screen.
- **iPhone:** Open the deployed site in Safari, tap Share, choose Add to Home Screen, then tap Add.

The installed app uses the same React codebase as the desktop site. It does not require a separate Android or iOS project.

## Data and backups

Invoices and the current draft are stored in the browser's local storage on the device. They are not synced to another phone or computer. Use **Saved invoices → Export backup** regularly and keep the JSON backup somewhere safe. Use **Import backup** to restore it.

Clearing browser/site data can remove locally stored invoices. For multi-device sync, user accounts, shared access and server-side backups, connect a backend/database in a later phase.

## PDF notes

The Download PDF action renders the invoice preview and creates an A4 PDF in the browser. The app does not upload invoice data to a server to create the PDF.

