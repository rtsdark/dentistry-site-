# Dr. Beenu Singh - Dental Surgeon Website

## Overview
A dynamic, professional single-page website for Dr. Beenu Singh (MDS AIIMS Delhi, BDS KGMC Lucknow), Medical Officer at CHC Bilariyaganj. The site features medical-style parallax motion, 3D elements, infographic-style educational content, and an appointment booking system.

## Features
- **Hero Section**: 3D floating elements, parallax scrolling, professional profile display
- **What Are Teeth?**: Interactive SVG tooth anatomy with labeled parts and educational facts
- **Teeth Infections**: 4 pictorial infographic cards (Gingivitis, Periodontitis, Dental Abscess, Pulpitis) with visual severity indicators
- **Cavities Progression**: 4-stage visual guide from mild to severe with treatment recommendations
- **Dental Procedures**: 6 clickable procedure boxes that open detailed modals with:
  - Step-by-step procedure explanation
  - Duration, recovery time, and cost info
  - Appointment scheduling form with time slots
- **Smooth Animations**: GSAP ScrollTrigger animations for scroll-driven effects
- **Responsive Design**: Works on desktop, tablet, and mobile

## How to Add the Doctor's Photo
1. Save the image you provided as `doctor-profile.jpg`
2. Place it in the same folder as `index.html` (inside `dr-beenus-site/`)
3. The website will automatically load it in the professional 3D frame on the hero section

## How to Open the Website
Simply double-click `index.html` to open it in your web browser, or:
- Right-click → Open With → Google Chrome / Firefox / Edge
- Or serve via a local server for best performance

## File Structure
```
dr-beenus-site/
├── index.html          (Main website - all CSS and JS included)
└── doctor-profile.jpg  (Your image - needs to be added)
```

## Appointment Scheduling
The appointment form in each procedure modal allows patients to:
- Select their preferred date
- Choose from available time slots (9 AM - 3 PM)
- Enter their details and symptoms
- Submit the request

**Note**: The form currently shows a confirmation alert. For a live system, connect it to a backend or email service.

## Technical Details
- **GSAP + ScrollTrigger**: Scroll animations and parallax effects
- **CSS 3D Transforms**: 3D card tilts and perspective effects
- **SVG Graphics**: Custom-drawn dental infographics and icons
- **No external dependencies** except GSAP (loaded via CDN)
- **Single file**: Everything is self-contained in `index.html`

## Customization
You can easily edit:
- Doctor name, credentials, and CHC details in the HTML
- Contact hours and availability in the footer
- Procedure descriptions and steps in the JavaScript `procedureData` object
- Colors via CSS variables at the top of the style section

## Colors Used
- Medical Teal: `#006064`
- Medical Cyan: `#00bcd4`
- Medical Blue: `#0d47a1`
- Clean White: `#f5f9f9`
- Professional gradient backgrounds throughout

---
Created for Dr. Beenu Singh | CHC Bilariyaganj | Rural Dental Health Initiative
