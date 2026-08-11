# FrameInGoa — HH Goa 2026 Builder ID Generator

This is the runnable React/Vite project for the HH Goa 2026 frame/ID-card task.

## The generated Builder ID

The Builder ID output is intentionally designed around the supplied Goa-themed reference: deep ocean-blue top, sunset orange/cyan gradient, tropical palms, large HH GOA 2026 branding, prominent user photo, role/stack/location rows, a large Builder Title badge, #FrameInGoa and a small QR code to hhgoa.com.

## Included features

- Builder ID as the primary output
- Profile Frame
- Team Frame (up to 4 people)
- JPG/JPEG/PNG/HEIC/HEIF upload
- Automatic image normalization and cropping
- Photo zoom / horizontal / vertical positioning
- Canvas-generated real PNG files
- Download
- X share intent with #FrameInGoa
- Builder title generated from role/stack
- Optional QR code to https://hhgoa.com/
- Demo mode
- No login or signup
- Mobile responsive
- Browser-first photo processing

## Run on Windows PowerShell

```powershell
cd "C:\path\to\FrameInGoa-HH-Goa-2026-ID"
npm install
npm run dev
```

Then open the localhost URL printed by Vite.

## Production build

```powershell
npm run build
npm run preview
```

## Important X limitation

A browser cannot attach a locally generated PNG directly to an X post through the public intent URL. The app therefore generates the real PNG locally and opens X with a pre-filled caption. The user can attach the downloaded image to the post. A production backend with persistent image URLs/OG images can be added later if the event specifically requires one-click image attachment.

## Design reference

`design-reference.png` is the visual reference supplied for the Builder ID. The canvas renderer in `src/utils/canvas.js` recreates the key composition in code rather than using the reference image as the user's final card: tropical palms, ocean/sunset background, prominent photo area, HH GOA 2026 branding, builder information, orange Builder Title banner, #FrameInGoa and QR area.
