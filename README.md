# LILsoft Engineering — Interactive 3D Portfolio

**LILsoft Engineering** delivers custom software and AI solutions for growing businesses. Led by **Lito Eclevia, Principal Software Engineer**, and based in Anaheim, CA.

This multipage site is the public face of LILsoft Engineering: a dark cosmic theme with a falling 3D astronaut, Bento layouts, hover project previews, and a navy / coral-orange (`#FF8C42`) palette. It showcases live, client-ready work: custom web apps, booking systems, and full-stack platforms built to help businesses scale.

---

## Live Portfolio

**GitHub Pages:** [https://software-me.github.io/lito-3d-portfolio/](https://software-me.github.io/lito-3d-portfolio/)

| Page | URL |
|------|-----|
| Home | [index.html](https://software-me.github.io/lito-3d-portfolio/) |
| About | [about.html](https://software-me.github.io/lito-3d-portfolio/about.html) |
| Work | [work.html](https://software-me.github.io/lito-3d-portfolio/work.html) |
| Contact | [contact.html](https://software-me.github.io/lito-3d-portfolio/contact.html) |

---

## What LILsoft Engineering Builds

- Custom web applications and business portals
- Reservation / booking engines with real-time availability
- Secure authentication, payments, and API integrations
- AI-assisted automations and cloud-hosted deployments

---

## Featured Case Study: Luxury Resort Reservation Platform

Flagship live full-stack project, featured at the top of the Work page:

- **Real-Time Overlap Availability Engine**: prevents double bookings
- **Secure User Authentication**
- **Admin Inventory Dashboard**: room inventory management
- **Interactive Demo Checkout**

| | |
|---|---|
| **Stack** | Node.js · Express · PostgreSQL · EJS |
| **Live demo** | Available on request via the [Contact page](https://software-me.github.io/lito-3d-portfolio/contact.html) |

---

## Tech Stack (This Site)

- **React 19** + **Vite**: multipage HTML entries (`index`, `about`, `work`, `contact`)
- **React Three Fiber** / **Drei** / **Three.js**: interactive 3D hero
- **Tailwind CSS v4**: responsive UI and cosmic theme
- **Motion**: micro-interactions and hover previews
- **GitHub Pages**: production output in `docs/` with `base: /lito-3d-portfolio/`

---

## Key Features

- Drag-to-rotate 3D model on the Home hero
- Multipage navigation with active-state highlighting
- Custom cosmic backgrounds for Home, About/Work, and Contact
- About Bento grid (bio, capabilities, timezone globe, tech stack)
- Work list with floating hover thumbnails and live demo links
- Contact page with email and LinkedIn

---

## Setup & Build

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install

```bash
npm install
```

### Local development

```bash
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173/lito-3d-portfolio/`).

### Production build (GitHub Pages)

```bash
npm run build
```

Vite writes the site to **`docs/`**, which GitHub Pages serves from the `main` branch. There is no separate `npm run deploy` script. Pushing an updated `docs/` folder to `main` updates the live site.

### Preview the production build locally

```bash
npm run preview
```

---

## Repository Structure (high level)

```
├── index.html / about.html / work.html / contact.html   # Multipage entries
├── public/
│   ├── backgrounds/                                     # hero-bg, about-work-bg, contact-landing-bg
│   ├── models/                                          # 3D models (GLB)
│   └── assets/                                          # Logos, icons, project previews
├── src/
│   ├── App.jsx                                          # Page shell, nav, backgrounds, footer
│   ├── components/                                      # Bento, brand, work list
│   └── sections/                                        # Hero (3D scene)
├── docs/                                                # Built site for GitHub Pages
├── vite.config.js                                       # base + multipage inputs
└── package.json
```

---

## Contact

**Lito Eclevia** · Principal Software Engineer, LILsoft Engineering  
Anaheim, CA (PST)

- Email: [loretoeclevia@gmail.com](mailto:loretoeclevia@gmail.com)
- LinkedIn: [Connect with Lito on LinkedIn](https://www.linkedin.com/in/loreto-eclevia-3422872b)
- Portfolio: [https://software-me.github.io/lito-3d-portfolio/](https://software-me.github.io/lito-3d-portfolio/)

3D Models: "Space Shuttle Orbiter" by Zoe XR & "SpaceShip | #1" by Danni Bittman (CC-BY via Poly Pizza)
