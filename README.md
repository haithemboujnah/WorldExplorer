<div align="center">

# 🌍 World Explorer

### An interactive educational web app for kids (6-10) to explore countries, discover cultures & geography, and learn through quizzes & gamified challenges.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-8-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](https://opensource.org/licenses/MIT)

[🚀 Demo](#-demo) · [✨ Features](#-features) · [🛠️ Tech Stack](#️-tech-stack) · [📦 Installation](#-installation) · [📸 Screenshots](#-screenshots)

</div>

---

## 🎯 About

**World Explorer** is an **interactive educational web application** designed for children aged **6–10**. It transforms geography learning into an adventure:

- 🗺️ **Explore** 30+ countries on an interactive world map
- 🎯 **Learn** through timed quizzes with star rewards
- 🏛️ **Collect** 70+ monuments and cultural objects
- 🧑‍🚀 **Customize** your own avatar and travel the world
- 🏅 **Earn** badges, complete quests, and track your progress

Each child starts their journey in their **home country** and progressively unlocks neighboring countries by passing educational quizzes — discovering cultures, flags, capitals, gastronomy, and fun facts along the way.

---

## ✨ Features

### 👶 For Children

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Sign up with name, age, avatar & home country |
| 📊 **Dashboard** | Track level, XP, stars, quests and progression |
| 🗺️ **Interactive Map** | Explore countries with zoom, drag & fullscreen mode |
| 🌍 **Country Details** | Flags, capitals, culture, gastronomy, monuments & fun facts |
| ⏱️ **Timed Quizzes** | Answer 5-10 questions against the clock, earn 1-3 ⭐ |
| 🔓 **Progressive Unlocking** | Unlock neighboring countries through quizzes |
| 🏛️ **Collection** | Collect monuments, cultural objects & natural wonders |
| 🧑‍🚀 **Customizable Avatar** | Skin, outfit, clothes color & accessories |
| ✈️ **Travel** | Move your character between unlocked countries |
| 🏅 **Badges & Rewards** | Earn stars, XP and badges automatically |
| 📈 **Progress Tracking** | View visited countries, continents & quiz history |
| 👤 **Personal Profile** | Update your name, age and avatar anytime |

### 👨‍💼 For Administrators

| Feature | Description |
|---------|-------------|
| 📊 **Admin Dashboard** | Overview of users, countries & global statistics |
| 👥 **User Management** | Create, edit, deactivate or delete users |
| 🌍 **Country Management** | Full CRUD with enriched data (area, population, culture...) |
| ❓ **Quiz Management** | Create & edit questions per country |
| 🏛️ **Monument Management** | Manage collectible items & rarities |
| 🏅 **Badge Management** | Configure badge conditions & rewards |
| 🌐 **Continent Management** | CRUD for continents |
| 🔗 **Neighbor Management** | Define country adjacency relationships |

---

## 🛠️ Tech Stack

### Frontend
<p align="left">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind" />
</p>

- **React 18** + **TypeScript 5**
- **Vite** (blazing fast build)
- **Tailwind CSS 3** (utility-first styling)
- **Framer Motion** (animations)
- **React Leaflet** + **Leaflet.js** (interactive map)
- **GeoJSON** (country polygons)
- **canvas-confetti** (celebrations)
- **Lucide React** (icons)

### Backend
<p align="left">
  <img src="https://skillicons.dev/icons?i=dotnet,cs" />
</p>

- **ASP.NET Core 8** Web API
- **C# 12**
- **Entity Framework Core 8**
- **ASP.NET Core Identity** (auth + roles)
- **JWT** (JSON Web Tokens)
- **Swagger / OpenAPI** (API docs)

### Database
<p align="left">
  <img src="https://skillicons.dev/icons?i=mysql" />
</p>

- **MySQL 8**
- **Pomelo.EntityFrameworkCore.MySql** provider
- **Code-First migrations**

### DevOps
- **Git** + **GitHub**
- **Visual Studio 2022** (backend)
- **VS Code** (frontend)

---

## 📁 Project Structure

world-explorer/
│
├── 📂 WorldExplorer.API/ # Backend
│ ├── Controllers/ # API endpoints
│ ├── Data/ # DbContext + migrations + seeds
│ ├── DTOs/ # Data Transfer Objects
│ ├── Entities/ # Database models
│ ├── Services/ # Business logic (JWT, Badges, Quiz)
│ ├── Program.cs # Entry point
│ └── appsettings.json # Configuration
│
├── 📂 world-explorer-client/ # Frontend
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── context/ # React contexts (Auth)
│ │ ├── hooks/ # Custom hooks
│ │ ├── pages/ # Route pages
│ │ ├── services/ # API clients
│ │ ├── types/ # TypeScript types
│ │ └── utils/ # Helpers
│ ├── public/
└─└── vite.config.ts

---

## 🚀 Installation

### Prerequisites

Make sure you have installed:
- ✅ **.NET SDK 8.0** — [Download](https://dotnet.microsoft.com/download)
- ✅ **Node.js 18+** — [Download](https://nodejs.org/)
- ✅ **MySQL 8.0+** — [Download](https://dev.mysql.com/downloads/)
- ✅ **Visual Studio 2022** or **VS Code**
- ✅ **Git**

### 1️⃣ Clone the repository

```bash
git clone https://github.com/haithemboujnah/world-explorer
cd world-explorer