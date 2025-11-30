# 🌍 WHERE IN THE WORLD? - Advanced REST Countries API Integration

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

## 🚀 Live Demo
**[View the Live Application Here](https://world-atlas-kappa-murex.vercel.app/)**

## 📖 Overview
This project is a robust data visualization application that integrates with the REST Countries API to display comprehensive global data. It goes beyond simple data fetching by implementing dynamic routing, complex state management, and responsive design patterns.

The application serves as a deep dive into handling **asynchronous JavaScript**, **nested JSON data structures**, and **modern React hooks**.

## ✨ Key Features
* **Dynamic Routing:** Utilizes `react-router-dom` to generate individual detail pages for over 250+ countries.
* **Advanced Data Parsing:** Handles inconsistent API schemas (e.g., parsing native names and currencies which vary dynamically by country key).
* **Search & Filtering:** Real-time client-side filtering by region and name.
* **Responsive UI:** Fully responsive grid layout built with **Tailwind CSS**, optimized for mobile, tablet, and desktop.
* **Loading States:** Implemented skeleton loaders and spinners for optimal User Experience (UX) during data fetching.

## ⚙️ Technical Challenges & Solutions

### 1. Handling Dynamic Object Keys
The REST Countries API returns nested objects with unpredictable keys (e.g., `nativeName` keys change based on the language, like `eng`, `spa`, `deu`).
* **The Problem:** We cannot access `data.name.nativeName.eng.common` because `.eng` doesn't exist for every country.
* **The Solution:** I implemented a dynamic mapping utility using `Object.values()` to transform unknown object keys into iterable arrays, allowing the UI to render data agnostically regardless of the country's native language.

### 2. Deep Linking & State Preservation
Ensuring that a user can refresh the page on a specific country details view (e.g., `/country/Belgium`) without losing state or crashing the application required careful implementation of `useEffect` dependencies and route parameter handling.

## 🛠️ Tech Stack
* **Frontend:** React.js (Hooks, Context API)
* **Styling:** Tailwind CSS (Grid, Flexbox, Responsive modifiers)
* **Routing:** React Router v6
* **Build Tool:** Vite
* **Deployment:** Vercel CI/CD

## 💻 Installation & Setup

If you want to run this locally:

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/REPO_NAME.git](https://github.com/YOUR_USERNAME/REPO_NAME.git)
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

## 🔮 Future Improvements
* Implementation of Infinite Scroll for better performance on mobile.
* Adding a "Border Countries" interactive map widget.
* Unit testing with Jest/React Testing Library.

---
*Developed by [Shaurya Gupta]*
