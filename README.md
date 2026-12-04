# 🌍 World Explorer

<div align="center">

### An interactive educational web app for kids (6–10) to explore countries, discover cultures & geography, and learn through quizzes and gamified challenges.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-8-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[✨ Features](#-features) · [🛠️ Tech Stack](#️-tech-stack) · [📦 Installation](#-installation) · [📸 Screenshots](#-screenshots)

</div>

---

## 🎯 About

**World Explorer** is an interactive educational web application designed for children aged **6–10**. It transforms geography learning into an adventure:

- 🗺️ **Explore** 30+ countries on an interactive world map.
- 🎯 **Learn** through timed quizzes with star rewards.
- 🏛️ **Collect** 70+ monuments and cultural objects.
- 🧑‍🚀 **Customize** your own avatar and travel the world.
- 🏅 **Earn** badges, complete quests, and track your progress.

Each child starts their journey in their **home country** and progressively unlocks neighboring countries by passing educational quizzes, discovering cultures, flags, capitals, gastronomy, and fun facts along the way.

---

## ✨ Features

### 👶 For Children

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Sign up with name, age, avatar, and home country |
| 📊 **Dashboard** | Track level, XP, stars, quests, and progression |
| 🗺️ **Interactive Map** | Explore countries with zoom, drag, and fullscreen mode |
| 🌍 **Country Details** | Discover flags, capitals, culture, gastronomy, monuments, and fun facts |
| ⏱️ **Timed Quizzes** | Answer 5–10 questions against the clock and earn 1–3 ⭐ |
| 🔓 **Progressive Unlocking** | Unlock neighboring countries by completing quizzes |
| 🏛️ **Collection** | Collect monuments, cultural objects, and natural wonders |
| 🧑‍🚀 **Customizable Avatar** | Customize skin, outfits, clothing colors, and accessories |
| ✈️ **Travel** | Move your character between unlocked countries |
| 🏅 **Badges & Rewards** | Earn stars, XP, and badges automatically |
| 📈 **Progress Tracking** | View visited countries, continents, and quiz history |
| 👤 **Personal Profile** | Update your name, age, and avatar anytime |

### 👨‍💼 For Administrators

| Feature | Description |
|---|---|
| 📊 **Admin Dashboard** | Overview of users, countries, and global statistics |
| 👥 **User Management** | Create, edit, deactivate, or delete users |
| 🌍 **Country Management** | Full CRUD with enriched data (area, population, culture, etc.) |
| ❓ **Quiz Management** | Create and edit questions for each country |
| 🏛️ **Monument Management** | Manage collectible items and their rarities |
| 🏅 **Badge Management** | Configure badge conditions and rewards |
| 🌐 **Continent Management** | Create, edit, and delete continents |
| 🔗 **Neighbor Management** | Define country adjacency relationships |

---

## 🛠️ Tech Stack

### Frontend

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind" alt="Frontend technologies" />
</p>

- **React 18** + **TypeScript 5**
- **Vite** – Fast development and build tool
- **Tailwind CSS 3** – Utility-first CSS framework
- **Framer Motion** – Animations and transitions
- **React Leaflet** + **Leaflet.js** – Interactive maps
- **GeoJSON** – Geographic data and country polygons
- **canvas-confetti** – Celebration effects
- **Lucide React** – Icons

### Backend

<p align="left">
  <img src="https://skillicons.dev/icons?i=dotnet,cs" alt="Backend technologies" />
</p>

- **ASP.NET Core 8** – Web API
- **C# 12**
- **Entity Framework Core 8** – ORM
- **ASP.NET Core Identity** – Authentication and role management
- **JWT** – JSON Web Token authentication
- **Swagger / OpenAPI** – API documentation

### Database

<p align="left">
  <img src="https://skillicons.dev/icons?i=mysql" alt="Database technology" />
</p>

- **MySQL 8**
- **Pomelo.EntityFrameworkCore.MySql** – MySQL provider for EF Core
- **Code-First Migrations**

### Development Tools

- **Git** + **GitHub**
- **Visual Studio 2022** – Backend development
- **Visual Studio Code** – Frontend development

---

## 📁 Project Structure

```text
world-explorer/
│
├── WorldExplorer/              # Backend
│   ├── Controllers/                # API endpoints
│   ├── Data/                       # DbContext, migrations, and seeds
│   ├── DTOs/                       # Data Transfer Objects
│   ├── Entities/                   # Database models
│   ├── Services/                   # Business logic
│   ├── Program.cs                  # Application entry point
│   └── appsettings.json            # Application configuration
│
├── Frontend/          # Frontend
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   ├── context/                # React contexts (authentication)
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── pages/                  # Application pages
│   │   ├── services/               # API clients
│   │   ├── types/                  # TypeScript types
│   │   └── utils/                  # Helper functions
│   ├── public/                     # Static assets
│   └── vite.config.ts              # Vite configuration
│
└── README.md
```

---

## 🚀 Installation

### Prerequisites

Make sure you have installed:

- ✅ **.NET SDK 8.0** – [Download](https://dotnet.microsoft.com/download)
- ✅ **Node.js 18+** – [Download](https://nodejs.org/)
- ✅ **MySQL 8.0+** – [Download](https://dev.mysql.com/downloads/)
- ✅ **Visual Studio 2022** or **VS Code**
- ✅ **Git** – [Download](https://git-scm.com/)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/haithemboujnah/world-explorer.git
cd world-explorer
```

### 2️⃣ Configure the Database

Create a MySQL database and update the connection string in the backend configuration (`appsettings.json`).

Example:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=WorldExplorerDB;User=root;Password=YOUR_PASSWORD;"
  }
}
```

Replace `YOUR_PASSWORD` with your MySQL password.

### 3️⃣ Run the Backend

```bash
cd WorldExplorer
dotnet restore
dotnet ef database update
dotnet run
```

The API will start on the configured application URL.

### 4️⃣ Run the Frontend

Open another terminal:

```bash
cd world-explorer-client
npm install
npm run dev
```

The frontend will be available at the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

---

## 📸 Screenshots

### 📊 Children's Dashboard
![Children's Dashboard](./frontend/screenshots/enfant.png)

---

<div align="center">

**Made by [Haithem Boujnah](https://github.com/haithemboujnah)**

</div>