# Hostel Management System — Web Showcase Design System

## 1. Visual Direction
Matched directly to the Flutter mobile application's UI language:
- **Primary Brand Navy**: `#1D2759` (buttons, active pills, primary headers)
- **Primary Hover**: `#151D44`
- **Soft Lavender Surface**: `#F4F2FA` (page canvas & subtle gradients)
- **Lavender Tint**: `#EAE6F7` (icon badges, secondary surfaces)
- **Card Surface**: `#FFFFFF` (rounded `20px` cards with crisp `1px solid #E5E7EB` borders)
- **Rose Accent**: `#EC4899` / Soft Blush `#FDF2F8` (pending counts, notification badges, alerts)
- **Emerald Status**: `#10B981` / Soft Mint `#ECFDF5` (allowed gate scans, active access)
- **Amber Status**: `#D97706` / Soft Amber `#FFFBEB` (special permissions, warnings)
- **Text Primary**: `#111827`
- **Text Muted**: `#4B5563`

## 2. Typography
- **Display & UI**: `Plus Jakarta Sans` (400, 500, 600, 700, 800)
- **Technical / Monospace**: `JetBrains Mono` (400, 500) for API paths, SHA-256 checksums, and database table names

## 3. Global Footer Contract (Every Page)
Every HTML page (`index.html`, `features.html`, `download.html`, `architecture.html`) includes a dedicated **Institutional & Club Branding Strip** at the bottom with **2 explicit logo slots**:
1. **Slot 1 — College Logo** (`assets/logos/college-logo.png` placeholder box with dashed drop-zone & clear dimensions)
2. **Slot 2 — Club Logo** (`assets/logos/club-logo.png` placeholder box with dashed drop-zone & clear dimensions)

Users can simply place `college-logo.png` and `club-logo.png` inside `assets/logos/` (or edit the `<img>` tags in the footer) and they will render automatically without breaking layout.
