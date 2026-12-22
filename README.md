# MISK — Digital Dining Experience

A thoughtfully designed digital restaurant menu that brings together refined visual design, intuitive navigation, and seamless interactions.

**MISK** is a QR-based digital menu concept built with React, designed to transform the traditional restaurant menu into an engaging digital dining experience.

From discovering dishes and exploring their details to building an order and continuing through WhatsApp, every interaction is designed to feel simple, intuitive, and visually cohesive.

**[Live Demo](https://misk-menu.vercel.app/)** | **[GitHub Repository](https://github.com/SelvanaNassar/misk-menu)**

> **Note:** MISK is an independent concept project. Menu items, descriptions, prices, restaurant information, and ordering data are illustrative and intended for demonstration purposes. It is not affiliated with an actual restaurant.

---

## 🎯 Project Overview

MISK explores how thoughtful frontend development and editorial-inspired design can turn an everyday restaurant menu into a more engaging digital experience.

The visual direction combines contemporary luxury with warm, natural tones, refined typography, cinematic food photography, and carefully structured layouts.

Rather than presenting dishes as a conventional list, MISK aims to make browsing, discovering, and selecting dishes an enjoyable part of the dining experience.

---

## ✨ Features

The core experience has been implemented and is available in the live demo.

- **Editorial Hero Section:** An immersive introduction with custom art direction and a distinctive visual identity.
- **Interactive Category Navigation:** Browse menu sections through horizontally scrollable category filters.
- **Dynamic Menu Display:** Dishes are rendered dynamically from structured data.
- **Responsive Dish Grid:** Adaptive layouts designed for mobile, tablet, and desktop screens.
- **Dish Details Modal:** Explore dish descriptions, prices, preparation times, availability, tags, and allergen information.
- **Quantity Selection:** Adjust dish quantities before adding them to the cart.
- **Shopping Cart:** Add dishes, update quantities, remove items, and review the order summary through an interactive cart drawer.
- **WhatsApp Ordering:** Prepare an order message containing selected dishes, quantities, and prices, then continue the ordering flow through WhatsApp.
- **Optimized Food Images:** Responsive image delivery using modern formats and multiple image sizes.
- **Responsive Interactions:** Touch-friendly controls and interaction feedback across screen sizes.

---

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- HTML5
- CSS3
- React Hooks
- Context API
- Custom Hooks
- Git & GitHub
- Vercel

---

## 🎨 Design Direction

MISK follows an **Editorial Luxury** visual direction, built around:

- Warm, sophisticated colors inspired by espresso, walnut, champagne, and ivory.
- Cormorant Garamond for expressive editorial headings.
- DM Sans for clean and readable interface typography.
- Cinematic food imagery and carefully composed visual layouts.
- Subtle transitions and interactive details.
- A consistent visual language across the menu, dish details, and shopping cart.

The goal is to create an experience that feels like an extension of a restaurant's identity rather than a conventional digital menu.

---

## 🧩 Development Approach

The project follows a component-based architecture with a focus on:

- Reusable and maintainable React components.
- Data-driven rendering of menu categories and dishes.
- Separation of UI components, application logic, and data.
- Shared cart state management.
- Custom hooks for reusable behavior.
- Responsive layouts and touch-friendly interactions.
- Performance-conscious image optimization.

---

## 🚀 Project Status

**Core features implemented — ongoing refinements.**

The main digital menu experience, interactive dish details, shopping cart, and WhatsApp ordering flow are implemented and deployed.

Further refinements may include accessibility improvements, additional interaction polish, and continued cross-device testing.

---

## 📂 Project Structure

The project follows a component-based architecture to keep the code organized, reusable, and maintainable.

```text

├── src/
│   ├── components/
│       ├── layout/
│       │   ├── Header.jsx
│       │   └── Footer.jsx
│       ├── menu/
│       │   ├── DishImage.jsx
│       │   ├── MenuHero.jsx
│       │   ├── CategoryFilter.jsx
│       │   ├── MenuGrid.jsx
│       │   ├── DishCard.jsx
│       │   └── DishDetails.jsx
│       └── cart/
│           └── CartDrawer.jsx
│   ├── data/
│       ├── categories.js
│       ├── dishes.js
│       └── restaurant.js
│   ├── hooks/
│       ├── useCart.js
│       └── useScrollReveal.js
│   ├── pages/
│       └── MenuPage.jsx
│   ├── App.jsx
│   └── index.css
├── public/
│   ├── desserts/
│   ├── drinks/
│   ├── grills/
│   ├── main-courses/
│   ├── pasta-risotto/
│   ├── salads/
│   ├── soups/
│   ├── starters/
│   └── hero/
├── index.html
└── README.md

```

## ⚙️ Getting Started

To run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/SelvanaNassar/misk-menu.git
```

2. Navigate to the project directory:

```bash
cd misk-menu
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 💡 Project Purpose

MISK is an independent frontend development concept project focused on exploring how design and technology can improve familiar everyday experiences.

It demonstrates practical application of React, component architecture, state management, responsive UI development, and interactive user experience design.

The project also explores the relationship between visual identity and usability, showing how attention to detail can make a functional interface feel more engaging and memorable.

---

## 👩‍💻 Author

**ENG. Selvana Nassar**  
Frontend Developer

- **GitHub:** [SelvanaNassar](https://github.com/SelvanaNassar)
- **LinkedIn:** [Selvana Nassar](https://www.linkedin.com/in/selvana-nassar-a83538216)
- **Email:** [selvananassar@gmail.com](mailto:selvananassar@gmail.com)

---

## 🖼️ Image Credits

Food photographs used in MISK are sourced from **Pexels** and credited to their respective creators.

| Photographer / Creator | Image File |
|---|---|
| Shameel Mukkath | [Photo 11009208](https://images.pexels.com/photos/11009208/pexels-photo-11009208.jpeg) |
| Lucas Palito | [Photo 22222979](https://images.pexels.com/photos/22222979/pexels-photo-22222979.jpeg) |
| Shameel Mukkath | [Photo 5817621](https://images.pexels.com/photos/5817621/pexels-photo-5817621.jpeg) |
| Sóc Năng Động | [Photo 33573171](https://images.pexels.com/photos/33573171/pexels-photo-33573171.jpeg) |
| Nguyen Tien Thanh | [Photo 31578572](https://images.pexels.com/photos/31578572/pexels-photo-31578572.jpeg) |
| Marta Dzedyshko | [Photo 7451880](https://images.pexels.com/photos/7451880/pexels-photo-7451880.jpeg) |
| Solodsha | [Photo 9008502](https://images.pexels.com/photos/9008502/pexels-photo-9008502.jpeg) |
| Bivouac Canteen Bar | [Photo 37449872](https://images.pexels.com/photos/37449872/pexels-photo-37449872.jpeg) |
| Fernanda Lima | [Photo 15805759](https://images.pexels.com/photos/15805759/pexels-photo-15805759.jpeg) |
| Tochukwu Ekeh | [Photo 37934621](https://images.pexels.com/photos/37934621/pexels-photo-37934621.jpeg) |
| RDNE Stock Project | [Photo 8522690](https://images.pexels.com/photos/8522690/pexels-photo-8522690.jpeg) |
| Richard L | [Photo 32722820](https://images.pexels.com/photos/32722820/pexels-photo-32722820.jpeg) |
| The Castlebar | [Photo 15662143](https://images.pexels.com/photos/15662143/pexels-photo-15662143.jpeg) |
| Mohamed9380 | [Photo 36691313](https://images.pexels.com/photos/36691313/pexels-photo-36691313.jpeg) |
| Valeriya | [Photo 16474898](https://images.pexels.com/photos/16474898/pexels-photo-16474898.jpeg) |
| cottonbro | [Photo 4543099](https://images.pexels.com/photos/4543099/pexels-photo-4543099.jpeg) |
| Max Griss | [Photo 6406460](https://images.pexels.com/photos/6406460/pexels-photo-6406460.jpeg) |
| Gryziu | [Photo 30579195](https://images.pexels.com/photos/30579195/pexels-photo-30579195.jpeg) |
| Nadin Sh | [Photo 18674111](https://images.pexels.com/photos/18674111/pexels-photo-18674111.jpeg) |
| Minchephoto | [Photo 7491885](https://images.pexels.com/photos/7491885/pexels-photo-7491885.jpeg) |
| Shameel Mukkath | [Photo 5638533](https://images.pexels.com/photos/5638533/pexels-photo-5638533.jpeg) |
| Nadin Sh | [Photo 18510261](https://images.pexels.com/photos/18510261/pexels-photo-18510261.jpeg) |
| Merve Gulhan | [Photo 36863872](https://images.pexels.com/photos/36863872/pexels-photo-36863872.jpeg) |
| Anthony Rahayel | [Photo 37389055](https://images.pexels.com/photos/37389055/pexels-photo-37389055.jpeg) |
| Viantric Creative | [Photo 15383783](https://images.pexels.com/photos/15383783/pexels-photo-15383783.jpeg) |
| Votsis Panagiotis | [Photo 3493579](https://images.pexels.com/photos/3493579/pexels-photo-3493579.jpeg) |
| cottonbro | [Photo 6853455](https://images.pexels.com/photos/6853455/pexels-photo-6853455.jpeg) |
| leeloothefirst | [Photo 5038909](https://images.pexels.com/photos/5038909/pexels-photo-5038909.jpeg) |
| Anhelina Vasylyk | [Photo 34326259](https://images.pexels.com/photos/34326259/pexels-photo-34326259.jpeg) |
| Alleksana | [Photo 5950430](https://images.pexels.com/photos/5950430/pexels-photo-5950430.jpeg) |
| Valeriya | [Photo 19859287](https://images.pexels.com/photos/19859287/pexels-photo-19859287.jpeg) |
| sejio402 | [Photo 34293330](https://images.pexels.com/photos/34293330/pexels-photo-34293330.jpeg) |
| Adrian Camilo | [Photo 17822647](https://images.pexels.com/photos/17822647/pexels-photo-17822647.jpeg) |
| Valeriya | [Photo 27969856](https://images.pexels.com/photos/27969856/pexels-photo-27969856.jpeg) |
| Furkan Fdemir | [Photo 7239317](https://images.pexels.com/photos/7239317/pexels-photo-7239317.jpeg) |
| Farhad Ibrahimzade | [Photo 8697543](https://images.pexels.com/photos/8697543/pexels-photo-8697543.jpeg) |
| Philippe Alamazani | [Photo 27562876](https://images.pexels.com/photos/27562876/pexels-photo-27562876.jpeg) |
| Vitaliy Haiduk | [Photo 29286763](https://images.pexels.com/photos/29286763/pexels-photo-29286763.jpeg) |
| Alex Agnoluzzi | [Photo 36370196](https://images.pexels.com/photos/36370196/pexels-photo-36370196.jpeg) |
| Nadin Sh | [Photo 16580980](https://images.pexels.com/photos/16580980/pexels-photo-16580980.jpeg) |

All images are credited to their respective creators and remain subject to the applicable Pexels license.

MISK is an independent frontend development concept project and is not affiliated with Pexels or the photographers.



