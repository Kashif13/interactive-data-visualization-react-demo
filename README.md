# Interactive Data Visualization Tool

This repository contains a modern React and TypeScript application that showcases
interactive charts and data exploration using **Chart.js** (via
`react‑chartjs‑2`). It demonstrates how to build a responsive, client‑side
dashboard that allows users to explore complex data through multiple
visualization types, filters and dynamic controls.

## 🧠 Project Summary

The app visualizes a simplified demographic dataset containing life
expectancy, GDP per capita and population for each world region over time. A
bubble chart displays the relationship between GDP and life expectancy while
encoding population as the bubble size. A line chart tracks the evolution of
the selected metric over the years for the chosen regions. Users can select
the year, choose which continents to display, pick the metric shown in the
line chart, and toggle dark/light mode. All state is managed via React
context, and the app is fully responsive thanks to Tailwind CSS.

## ✨ Features

- **Interactive bubble chart** showing GDP per capita (x‑axis), life
  expectancy (y‑axis) and population (bubble size) for a selected year.
- **Line/area chart** that plots the selected metric over time for the
  currently selected regions.
- **Dynamic filters** including year selection, continent toggles and metric
  dropdowns. Adjustments update the charts in real time.
- **Responsive design** built with Tailwind CSS and a dark mode toggle
  persisting the preference in `localStorage`.
- **TypeScript everywhere** with strict settings and proper typing for the
  dataset, context and chart components.
- **Unit tests** with Vitest and React Testing Library to verify core
  functionality.

## 🔧 Development

This project uses [Vite](https://vitejs.dev/) for an extremely fast
development experience and modern build tooling.

### Prerequisites

- Node.js 18 or newer
- npm (comes with Node.js)

### Installation & Running Locally

Clone the repository or extract the zip into a directory:

```bash
npm install
npm run dev
```

Vite will print a local URL (usually http://localhost:5173) where you can
interact with the app. Use `npm run build` to create a production bundle
under `dist` and `npm run preview` to serve the built output locally.

### Testing

Run the tests using:

```bash
npm test
```

## 🗃️ Dataset

The dataset lives under `src/data/dataset.ts` and contains high‑level
estimates for each world region in five different years (2000–2020). The
figures are illustrative rather than authoritative and serve to drive the
visualizations.

## 📦 Dependencies

Key runtime dependencies include:

- **react** and **react‑dom** – core UI library and DOM renderer.
- **react‑chartjs‑2** and **chart.js** – chart components and engine.
- **react‑router‑dom** – client‑side routing (used lightly).
- **tailwindcss** and **postcss** – utility‑first styling.
- **clsx** – utility for conditionally joining class names.

Dev dependencies include Vite, TypeScript, Vitest, React Testing Library and
Tailwind plugins.

---

This tool was built as part of an interview preparation task to illustrate
proficiency in building polished, interactive front‑end applications using
modern frameworks and libraries. Feel free to explore, modify and extend it!
