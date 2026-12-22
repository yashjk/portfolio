<div align="center">

# Yash Joshi — Portfolio

### A real-time 3D space portfolio — an actual rendered Earth, a synced day/night sun, and a rocket that reaches orbit.

[![Live](https://img.shields.io/badge/Live-yashjoshi.in-2b77e7?style=for-the-badge)](https://yashjoshi.in)
&nbsp;
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r185-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<a href="https://yashjoshi.in"><img src="docs/preview.png" alt="Portfolio hero — a rendered Earth from orbit with the sun rising over the limb" width="100%" /></a>

</div>

## ✨ Overview

My personal portfolio, rebuilt around a persistent, real-time 3D hero. Instead of a static illustration, the background is a rendered planet you can watch come alive: a rocket launches, becomes an orbiting satellite, and the sun rises from behind the Earth, arcs across the sky, and sets — with the day/night terminator, city lights, and atmosphere all staying in sync with it.

It's built to *demonstrate* the things a portfolio usually just claims: performance, accessibility, and attention to craft.

## 🌍 Highlights

- **Real Earth, not a texture-on-a-ball** — NASA Blue Marble day map, ocean specular, a drifting cloud layer, and a night-lights map.
- **Synced day/night** — a custom `onBeforeCompile` GLSL patch masks the **city lights to the night side** only, driven by the live sun direction.
- **Atmosphere shader** — cool-blue day limb with a warm **sunrise band at the terminator**.
- **A sun that behaves like a sun** — a distant, soft sprite on one big path: it emerges from behind the planet, sweeps across the sky, fades out past the right edge, and loops back — never popping in from the wrong side. The key light is derived from its position, so lighting always matches.
- **Rocket → satellite** — a launch on load that transforms into a limb-hugging orbit.
- **Liquid-glass UI** — translucent, backdrop-blurred project cards with a subtle sheen.
- **Background music toggle** — accessible, opt-in, persists across routes.

## ♿ Accessibility & 🚀 Performance

- Fully **keyboard-operable** and **screen-reader friendly**: skip link, landmarks, labelled nav, `aria` on interactive controls, decorative visuals hidden from AT.
- **WCAG-contrast** checked text; honours **`prefers-reduced-motion`** for UI transitions.
- Perf-minded 3D: capped device pixel ratio, GPU/compositor-crash hardening, imperatively-loaded textures (no Suspense stalls), and trimmed dependencies/assets.

## 🛠️ Tech Stack

| Area | Tools |
| --- | --- |
| Framework | **React 19**, React Router 7 |
| 3D / graphics | **Three.js (r185)**, @react-three/fiber 9, @react-three/drei 10, custom GLSL |
| Build | **Vite 8**, @vitejs/plugin-react |
| Styling | **Tailwind CSS 3**, PostCSS |
| Extras | react-vertical-timeline-component, EmailJS |
| Tooling | ESLint, Prettier |

## 🚀 Getting Started

> **Requires Node ≥ 22** (a transitive 3D dependency needs it). Uses **Yarn**.

```bash
# install
yarn install

# start the dev server (http://localhost:5173)
yarn dev

# production build + preview
yarn build
yarn preview

# lint
yarn lint
```

## Contact page

The `/contact` page is a static contact card with email, phone, location and the social profiles shared with the footer. Its primary link opens the [contact form on Google Forms](https://docs.google.com/forms/d/e/1FAIpQLScf_LXq_SdecumPYRXGfu8vgf5FqwRVdny17ASHW1L8Tsfmiw/viewform?usp=dialog) in a new tab. The site does not collect or send contact submissions itself.

No EmailJS, reCAPTCHA, Redis, Resend or contact-backend configuration is required. The Google Form URL is defined in `src/pages/Contact.jsx`; social profiles come from `src/constants/index.js`.

**Retire the old EmailJS template/service in EmailJS.** Its public identifiers remain in old deployed JavaScript, so replacing the page alone does not prevent direct calls to the old service. Remove any obsolete EmailJS, reCAPTCHA, Redis or Resend variables from Vercel, then deploy this static version. If you already created dedicated paid resources for the abandoned backend, remove them in their provider dashboards after confirming nothing else uses them.

Manage form questions, response access and any notification settings in Google Forms. Verify the form is published/accepting responses and opens for your intended audience in a signed-out browser. The supplied link returned a public Google Forms page titled “Contact Yash” during implementation; no response was submitted.

## 📁 Structure

```
src/
├─ components/
│  ├─ OrbitScene.jsx     # the 3D hero: Earth, sun, atmosphere, rocket → satellite
│  ├─ MusicToggle.jsx    # accessible background-music control
│  └─ Navbar.jsx
├─ pages/                # Home, About, Projects, Contact
├─ assets/textures/      # NASA Blue Marble day / specular / night-lights / clouds
├─ constants/            # experience, skills, projects data
└─ App.jsx               # persistent <Canvas> background + routes
```

## 📬 Connect

- 🌐 **[yashjoshi.in](https://yashjoshi.in)**
- 💼 [LinkedIn](https://www.linkedin.com/in/yash-joshi-2834491a2/)
- 🐙 [GitHub](https://github.com/yashjk)
- ✉️ injose.joshi@gmail.com

## 📄 License

[MIT](LICENSE) — feel free to explore the code. The NASA Blue Marble textures are courtesy of NASA's Visible Earth.
