<div align="center">

# 🇮🇳 भारत यात्रा — Incredible India Travel Planner

### *Discover the Soul of India — One Journey at a Time*

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.9.3-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Animations-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br/>

> 🕌 A culturally-inspired **Single Page Application** built with **React** that lets you explore, plan, book, and manage travel across the breathtaking destinations of India. Infused with traditional Indian aesthetics — saffron gradients, Hindi typography, mandala motifs — and powered by a modern, responsive UI.

</div>

---

<!-- ARCH-OVERVIEW:START -->
## 🏗️ Architecture at a Glance

A React single-page app for planning and booking trips across India.

### Architecture diagram

```mermaid
flowchart LR
    U["Traveller"] --> APP["React 19 SPA<br/>React Router 7"]
    APP --> AUTH["Login / Signup"]
    APP --> DEST["Destinations<br/>destination cards"]
    DEST --> BOOK["Booking form<br/>packages · travellers · dates"]
    BOOK --> PAY["Payment (demo)"]
    PAY --> CONF["Confirmation + confirmed booking"]
    CONF --> CAN["Cancellation"]
    APP --> IT["Itinerary planner"]
    CTX[("TravelContext<br/>React Context state")] --- AUTH & BOOK & CONF & IT
```

### Basic workflow

1. The traveller signs up or logs in.
2. They explore featured destinations and open one to see details.
3. In the **booking form** they choose a package, travellers and dates; the total price is calculated live.
4. A demo **payment** step leads to a booking **confirmation**, which can later be cancelled.
5. The **itinerary** page shows the planned trip day by day. Shared state lives in a React Context.

### Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, React Router 7, CSS |
| State | React Context (`TravelContext`) |
| Testing | React Testing Library, Jest |
| Build | Create React App (`react-scripts`), web-vitals |

### Algorithms

| Technique | Purpose |
|---|---|
| **Price calculation** | Package price × travellers, with add-ons, for the booking total |
| **Form validation** | Checks traveller, date and payment fields before confirming |

No machine-learning model is used.
<!-- ARCH-OVERVIEW:END -->

## 📸 Preview

```
🏠 Home  →  🗺️ Destinations  →  📋 Itinerary  →  📝 Booking  →  💳 Payment  →  ✅ Confirmation
```

> The app follows a clean, linear user journey from exploration to confirmed booking — all within a beautiful Indian-themed interface.

---

## ✨ Feature Highlights

<details>
<summary>🏛️ <strong>Indian Cultural Theme</strong></summary>

- Traditional gradient backgrounds in saffron 🟠, gold 🟡, and earthy tones
- Bilingual interface — **Hindi** (हिंदी) & **English** side by side
- Mandala patterns, cultural motifs, and heritage-inspired card designs
- Fully responsive — looks stunning on mobile, tablet, and desktop

</details>

<details>
<summary>🗺️ <strong>Destination Explorer</strong></summary>

- **6 iconic Indian states** featured with rich details:
  - 🏰 Rajasthan — Land of Kings
  - 🌴 Kerala — God's Own Country
  - ⛰️ Himachal Pradesh — Mountain Paradise
  - 🏖️ Goa — Beach Paradise
  - 🛕 Tamil Nadu — Temple Land
  - 🕌 Uttar Pradesh — Heart of India
- Cultural significance, highlights, travel duration, best season, and price range per destination
- Animated destination cards with hover effects and smooth transitions

</details>

<details>
<summary>📋 <strong>Itinerary Planner</strong></summary>

- Add and remove destinations interactively
- Set custom travel dates, activities, and personal notes
- **Auto budget calculator** based on selected destinations
- Summary dashboard: total days, number of destinations, estimated cost

</details>

<details>
<summary>📝 <strong>Booking System</strong></summary>

- Multi-step booking form: personal info → travel details → accommodation preferences
- Options for transportation type, budget range, and special requests
- Full booking lifecycle: **Create → Confirm → Pay → Cancel**
- Dedicated pages for `Confirmation`, `Payment`, `ConfirmedBooking`, and `Cancellation`

</details>

<details>
<summary>🔐 <strong>Authentication</strong></summary>

- User **Login** and **Sign Up** pages
- Context-based auth state (`isAuthenticated`, `user`, `logout`)
- Personalized navigation — shows "Welcome, [Name]" when logged in
- Secure logout with redirect to home

</details>

<details>
<summary>🎨 <strong>UI & Animations</strong></summary>

- Smooth hover effects, page transitions, and fade-in animations
- Micro-interactions for a polished user experience
- Clean, modern layout with Indian cultural elements throughout
- Intuitive navigation powered by React Router

</details>

---

## 🚀 Getting Started

### ✅ Prerequisites

Make sure you have the following installed:

| Tool | Minimum Version |
|------|----------------|
| [Node.js](https://nodejs.org/) | v14+ |
| npm | v6+ (bundled with Node) |

### 🛠️ Installation

```bash
# 1. Clone the repository
git clone https://github.com/karthikj30/BharatYatra.git
cd BharatYatra/my-travel

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Then open 👉 [http://localhost:3000](http://localhost:3000) in your browser.

---

## � Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode at `localhost:3000` |
| `npm test` | Launches the test runner in interactive watch mode |
| `npm run build` | Builds the optimized production bundle into `/build` |
| `npm run eject` | ⚠️ One-way operation — ejects CRA configuration |

---

## 🏗️ Project Structure

```
my-travel/
├── public/
│   ├── index.html              # HTML entry point
│   ├── manifest.json           # PWA manifest
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── Home.js / .css              # Landing page
│   │   ├── Destinations.js / .css      # Destination explorer
│   │   ├── DestinationCard.js / .css   # Individual destination card
│   │   ├── Itinerary.js / .css         # Trip planner
│   │   ├── EnhancedBooking.js / .css   # Booking form (multi-step)
│   │   ├── Confirmation.js / .css      # Booking confirmation view
│   │   ├── Payment.js / .css           # Payment page
│   │   ├── ConfirmedBooking.js / .css  # Post-payment summary
│   │   ├── Cancellation.js / .css      # Booking cancellation
│   │   ├── Login.js                    # User login
│   │   └── Signup.js                   # User registration
│   │
│   ├── context/
│   │   └── TravelContext.js    # Global state (auth, bookings, itinerary)
│   │
│   ├── App.js / App.css        # Root component & routing
│   ├── index.js / index.css    # React DOM entry
│   └── setupTests.js
│
├── package.json
└── README.md
```

---

## 🎨 Design System

### 🎨 Color Palette

| Color | Hex | Meaning |
|-------|-----|---------|
| 🟠 Saffron (Primary) | `#ff6b35` | Courage & sacrifice |
| 🟡 Gold (Secondary) | `#ffd700` | Prosperity & knowledge |
| 🟤 Earth Brown (Accent) | `#8b4513` | Stability & rootedness |
| ⚪ Warm White | `#fffaf0` | Purity & peace |

### 🔤 Typography

- **Hindi text** — Serif (Times New Roman) for a traditional, classical feel
- **English text** — Modern sans-serif for clean readability
- Clear hierarchy with proper heading weights and contrast ratios

### 🎞️ Animations

- ✅ Hover lift effects on cards and buttons
- ✅ Fade-in page transitions via React Router
- ✅ Smooth loading states and skeleton screens
- ✅ Subtle micro-interactions for form elements

---

## 🌍 Featured Destinations

| # | State | Hindi Name | Tagline |
|---|-------|-----------|---------|
| 1 | Rajasthan | राजस्थान | Land of Kings |
| 2 | Kerala | केरल | God's Own Country |
| 3 | Himachal Pradesh | हिमाचल प्रदेश | Mountain Paradise |
| 4 | Goa | गोवा | Beach Paradise |
| 5 | Tamil Nadu | तमिल नाडु | Temple Land |
| 6 | Uttar Pradesh | उत्तर प्रदेश | Heart of India |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.0 | UI library |
| **React Router DOM** | 7.9.3 | Client-side routing (SPA) |
| **Context API** | Built-in | Global state management |
| **CSS3** | — | Animations, gradients, layout |
| **JavaScript** | ES6+ | App logic |
| **Create React App** | 5.0.1 | Toolchain & build |

---

## 🗺️ App Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Home` | Landing page |
| `/destinations` | `Destinations` | Browse monuments & museums |
| `/itinerary` | `Itinerary` | Plan your trip |
| `/booking` | `EnhancedBooking` | Book your journey |
| `/confirmation` | `Confirmation` | Review booking details |
| `/payment` | `Payment` | Secure payment page |
| `/confirmed-booking` | `ConfirmedBooking` | Post-payment summary |
| `/cancellation` | `Cancellation` | Cancel an existing booking |
| `/login` | `Login` | User sign in |
| `/signup` | `Signup` | New user registration |

---

## � Deployment

Build and deploy to any static hosting provider:

```bash
npm run build
```

Then deploy the generated `/build` folder to:

| Platform | Guide |
|----------|-------|
| 🟦 **Vercel** | [vercel.com/docs](https://vercel.com/docs) |
| 🟩 **Netlify** | [docs.netlify.com](https://docs.netlify.com) |
| 🐙 **GitHub Pages** | `gh-pages` npm package |
| 🔥 **Firebase Hosting** | `firebase deploy` |
| ☁️ **AWS S3** | S3 static website hosting |

---

## 🤝 Contributing

Contributions are welcome! 🎉

```bash
# 1. Fork the repository
# 2. Create your feature branch
git checkout -b feature/amazing-feature

# 3. Commit your changes
git commit -m "feat: add amazing feature"

# 4. Push to your branch
git push origin feature/amazing-feature

# 5. Open a Pull Request 🚀
```

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- 🇮🇳 Inspired by the **rich cultural heritage** of India
- 🎨 Design influenced by **traditional Indian art, architecture, and the tricolor**
- 🔤 Hindi typography draws from classical Indian manuscript traditions
- 💡 Built with ❤️ using **React** and a deep love for India's diversity

---

<div align="center">

### 🌸 *भारत यात्रा* 🌸

**Experience the incredible diversity and beauty of India.**
*From the snow-capped Himalayas to the tropical beaches of Kerala — your journey starts here.*

🇮🇳 **Jai Hind!** ✨

</div>
