# ✨ Project Aureon

A modern, cinematic web experience built with a clean visual system, glassmorphism effects, smooth animations, responsive layouts, and a distinctive **Bagel Fat One** typography style.

Project Aureon focuses on creating an immersive interface that combines minimal design with cinematic visual elements such as video backgrounds, film-inspired animations, floating elements, and glass-effect navigation.

---

## 🎨 Features

* 🌗 **Dark & Light Theme**

  * Dedicated light and dark color systems
  * Theme-aware UI components and surfaces

* 🎬 **Cinematic Visual Experience**

  * Full-screen video backgrounds
  * Film-inspired animations
  * Projector-light effects
  * Film grain animation
  * Scrolling film-strip effects

* 🪟 **Glassmorphism UI**

  * Frosted glass surfaces
  * Backdrop blur
  * Transparent navigation elements
  * Subtle borders and layered shadows

* ✨ **Smooth Animations**

  * Floating elements
  * Pulsing glow effects
  * Horizontal drifting animations
  * Hanging-photo sway animations
  * Rope movement effects
  * Smooth transitions

* 📱 **Responsive Design**

  * Mobile-specific optimizations
  * Dynamic viewport support
  * Mobile navigation support
  * Horizontal overflow prevention
  * Touch-friendly interactions

* ♿ **Reduced Motion Support**

  * Respects the user's `prefers-reduced-motion` setting
  * Animations and transitions are reduced when requested

* 🎯 **Custom Design System**

  * Centralized CSS variables
  * Reusable colors
  * Consistent spacing and border radius
  * Reusable shadow and animation utilities

---

## 🖼️ Design System

Aureon uses a centralized CSS design system built around CSS custom properties.

### Colors

The interface includes a neutral monochrome foundation with simplified accent colors:

| Color             | Value     |
| ----------------- | --------- |
| 🔵 Accent Blue    | `#2563eb` |
| 🟢 Accent Emerald | `#059669` |
| 🟣 Accent Purple  | `#7c3aed` |
| 🔴 Destructive    | `#ef4444` |
| ⚫ Primary         | `#0a0a0a` |
| ⚪ Background      | `#ffffff` |

The dark theme switches the primary surfaces to deep blacks and dark grays while maintaining readable foreground and muted colors.

---

## 🔤 Typography

Aureon uses **Bagel Fat One** as its distinctive display font.

```css
@import url('https://fonts.googleapis.com/css2?family=Bagel+Fat+One&display=swap');
```

A dedicated utility class is also provided:

```css
.font-bagel {
  font-family: 'Bagel Fat One', cursive;
}
```

The project also defines a structured typography hierarchy for headings, paragraphs, labels, buttons, and inputs.

---

## 🪟 Glassmorphism

The project includes reusable glass-effect utilities.

### Glass Effect

```css
.glass-effect
```

Provides:

* Transparent background
* Backdrop blur
* Saturation enhancement
* Subtle borders
* Layered shadows
* Hover elevation

### Glass Navigation

```css
.glass-navbar
```

Designed specifically for navigation interfaces with stronger blur, transparency, borders, and layered shadows.

---

## 🎞️ Animation System

Aureon contains several reusable animations:

| Animation            | Purpose                          |
| -------------------- | -------------------------------- |
| `float-gentle`       | Gentle vertical floating         |
| `pulse-glow`         | Subtle glowing effect            |
| `drift-left`         | Horizontal movement to the left  |
| `drift-right`        | Horizontal movement to the right |
| `photoSway1`         | Floating photo movement          |
| `photoSway2`         | Floating photo movement          |
| `photoSway3`         | Floating photo movement          |
| `ropeSlackSway`      | Rope/hanging-element movement    |
| `filmScroll`         | Continuous film-strip movement   |
| `perforationsScroll` | Film perforation movement        |
| `filmGrain`          | Cinematic film grain movement    |
| `projectorLight`     | Projector-light pulsing effect   |

Reusable animation classes are provided so components can apply these effects without redefining the animation logic.

---

## 🎥 Video Background

The project provides a dedicated full-screen video container:

```css
.video-container
```

The video is positioned to cover the viewport while maintaining its aspect ratio.

```css
.video-container video {
  object-fit: cover;
}
```

On mobile devices, the project uses the dynamic viewport height:

```css
.video-container {
  height: 100dvh;
}
```

This helps provide a better full-screen experience on modern mobile browsers.

---

## 📱 Responsive Design

Aureon includes specific optimizations for screens below `768px`.

These include:

* Preventing horizontal scrolling
* Dynamic viewport height
* Reduced glass blur on mobile
* Mobile menu optimization
* Touch interaction improvements
* Responsive containers
* Full visibility of content sections
* Prevention of overflowing absolute-positioned elements

The design also includes ultra-wide screen handling for displays wider than `2560px`.

---

## ♿ Accessibility & Performance

The project respects operating-system accessibility preferences.

When users enable reduced motion, animations and transitions are significantly reduced:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

This helps make the experience more comfortable for users who are sensitive to motion.

---

## 🧱 Utility Classes

Several reusable utility classes are included:

```text
.font-bagel
.clean-border
.subtle-shadow
.elevated-shadow
.gentle-animation
.glass-effect
.glass-navbar
.text-shadow-strong
.text-shadow-medium
.float-gentle
.pulse-glow
.drift-left
.drift-right
.photo-sway-1
.photo-sway-2
.photo-sway-3
.rope-sway
.film-scroll-animation
.perforations-scroll-animation
```

These utilities make it easier to maintain consistent styling throughout the application.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/)
* npm
* Git

### 1. Clone the repository

```bash
git clone <this-repository-url>
```

### 2. Navigate into the project

```bash
cd <repository-name>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will then be available through the local development URL shown in your terminal.

---

## 📁 Project Structure

A typical project structure can be organized as:

```text
project-aureon/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   └── ...
│
├── package.json
├── README.md
└── ...
```

> The exact structure may vary depending on the current implementation.

---

## 🛠️ Development

Aureon was initially created using **Lovable**, with changes synchronized to the repository.

Development can also be performed locally using Node.js and npm.

For local development:

```bash
npm install
npm run dev
```

---

## 🌐 Browser Support

The project uses modern web technologies including:

* CSS Custom Properties
* CSS Backdrop Filters
* CSS Animations
* Dynamic Viewport Units
* Modern responsive CSS
* Reduced-motion media queries

For the best experience, use a modern version of:

* Chrome
* Edge
* Firefox
* Safari

---

## 📌 Design Philosophy

Project Aureon is built around a simple principle:

> **Minimal structure. Cinematic atmosphere. Smooth interaction.**

The interface combines a neutral foundation with carefully controlled accents, glass surfaces, atmospheric animations, and cinematic visual treatments.

Rather than overwhelming the user with visual elements, Aureon uses motion, depth, typography, and contrast to create a memorable experience.


6. Push the branch

```bash
git push origin feature/your-feature
```

7. Open a Pull Request

---

## 📄 License

Add your preferred license here, for example:

```text
MIT License
```

---

## 💡 Acknowledgements

* **Lovable** — Initial project development and workflow
* **Google Fonts** — Bagel Fat One typography
* **Open-source web technologies** — For the underlying development ecosystem
---

<p align="center">
  Built with creativity, code, and a little cinematic magic. ✨
</p>
