# Seniors Single — NGO Website

A warm, accessible, senior-first web application built for **Seniors Single**, a registered welfare community supporting single senior citizens (60+) in India.

## Accessibility & Senior-First Design
- **Typography**: 20px base font size (`18px` minimum everywhere), `1.7` line height, `Atkinson Hyperlegible` + `Noto Sans Devanagari` fonts.
- **WCAG AAA Contrast**: Deep forest green (`#144D2B`), warm saffron (`#B83B08`), dark charcoal (`#161A17`) on warm off-white (`#FAF8F3`), plus a persisted **High Contrast Mode** (`#000000` / `#FFFFFF` / `#FFE600`).
- **Accessibility Toolbar**: Persisted `A- / A / A+` text scale, High Contrast toggle, English / Hindi (`हिंदी`) toggle, and Web Speech API **"Listen to Page"** reader (`Play / Pause / Stop`).
- **Simple Navigation & Forms**: 56px+ tap targets, explicit text labels on every button, skip-to-content link, keyboard-accessible Lightbox, and multi-step forms with `localStorage` draft saving.

## Local Setup & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs Express + Vite on port `3000`):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Type-check:
   ```bash
   npm run lint
   ```

## Placeholder Content to Replace Before Launch (`TODO` Checklist)

All placeholders are clearly marked with `TODO` comments in `src/data/siteContent.ts` and `server.ts`:

1. **Phone, WhatsApp & Email** (`src/data/siteContent.ts` & `index.html`):
   - `phoneDisplay`, `phoneHref`, `whatsappHref`, `trusteeEmergencyDisplay`, `email`
2. **Office Address & Map Coordinates** (`src/data/siteContent.ts`, `Footer.tsx`, `ContactPage.tsx`):
   - Replace the placeholder Sector 14, New Delhi address and OpenStreetMap `bbox` coordinates with your verified office location.
3. **Trust Registration & Tax Exemption Details** (`src/data/siteContent.ts`):
   - Update `trustNumber`, `section80G`, and `nitiDarpan` with official trust registration numbers.
4. **Bank Account, IFSC, UPI ID & QR Code** (`src/data/siteContent.ts` & `src/pages/DonatePage.tsx`):
   - Replace `accountName`, `bankName`, `accountNumber`, `ifscCode`, `upiId`, and the placeholder SVG QR code with your real bank-issued QR image.
5. **Team Portraits, Member Stories & Gallery Photos** (`src/data/siteContent.ts`):
   - Replace placeholder team member bios/photos, testimonials, and event photos with consent-approved real photography.
6. **Form Submission Backend Integration** (`server.ts`):
   - Wire `POST /api/forms/:formType` to your NGO email service (e.g. Nodemailer / Resend) or Google Sheets webhook.
7. **Full-Text Printable PDFs** (`src/data/siteContent.ts` & `src/pages/BooksPage.tsx`):
   - Replace summary text downloads with hosted PDF files when available.
