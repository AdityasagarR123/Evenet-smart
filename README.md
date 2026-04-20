# Evenet Smart: Event Management System

Evenet Smart is a modern, high-performance **Event Management System** built with Next.js, MongoDB, and Tailwind CSS. It allows users to create, manage, and track events with ease, featuring a sleek dashboard and real-time database updates.

## 🚀 Key Features

*   **Smart Dashboard**: A central hub to view and manage all upcoming events.
*   **Mongoose Data Modeling**: Structured and validated data using a formal Schema.
*   **Local-First Architecture**: High-speed local database setup using MongoDB Community Server.
*   **Responsive UI**: Beautifully designed using Tailwind CSS and Radix UI components (Shadcn UI).
*   **Fast CRUD Operations**: Instant event creation and deletion with server-side revalidation.

## 🛠️ Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (App Router)
*   **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚦 Getting Started

Follow these steps to get a local copy up and running:

### 1. Prerequisites
*   [Node.js](https://nodejs.org/) (v18+)
*   [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed and running locally.
*   [MongoDB Compass](https://www.mongodb.com/products/compass) (optional, for visual debugging).

### 2. Environment Setup
Create a `.env.local` file in the root directory and add your local MongoDB URI:
```env
MONGODB_URI=mongodb://localhost:27017/EventManagementDB
```

### 3. Installation
```bash
npm install
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📁 Project Structure

*   `src/app/actions`: Server Actions for database operations.
*   `src/lib/mongodb.ts`: Mongoose connection utility.
*   `src/models/Event.ts`: Mongoose Schema and Model definition.
*   `src/components`: Reusable UI components.

## 📄 License
Distributed under the MIT License.

## 🤝 Contribution
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

---
*Created by Aditya Sagar*
